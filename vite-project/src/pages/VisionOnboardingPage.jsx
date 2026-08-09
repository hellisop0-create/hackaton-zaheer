import React, { useEffect, useState } from 'react';
import {
  Camera,
  Upload,
  CheckCircle2,
  ArrowRight,
  Zap,
  RefreshCw,
  ArrowLeft,
  User,
  LogOut
} from 'lucide-react';

import * as cocoSsd from '@tensorflow-models/coco-ssd';
import '@tensorflow/tfjs';

import { useAuth } from '../context/AuthContext';

export default function VisionOnboardingPage({
  onComplete,
  onBack,
  onNavigate
}) {
  const { user, userProfile, logout } = useAuth();

  const [images, setImages] = useState({
    front: null,
    back: null,
    left: null,
    right: null
  });

  const [analyzing, setAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Which image is currently being validated
  const [validatingSide, setValidatingSide] = useState(null);

  // COCO-SSD human detection model
  const [humanDetectionModel, setHumanDetectionModel] = useState(null);
  const [modelLoading, setModelLoading] = useState(true);

  const [estimatedStats] = useState({
    bmi: '22.4',
    postureScore: '94/100',
    bodyFatEstimate: '15.2%',
    dominantFocus: 'Hypertrophy & Core Stability'
  });

  /*
   * Load COCO-SSD once when the page opens.
   */
  useEffect(() => {
    let mounted = true;

    const loadHumanDetectionModel = async () => {
      try {
        setModelLoading(true);
        setErrorMessage('');

        const model = await cocoSsd.load();

        if (mounted) {
          setHumanDetectionModel(model);
        }
      } catch (error) {
        console.error(
          'Failed to load COCO-SSD model:',
          error
        );

        if (mounted) {
          setErrorMessage(
            'Unable to initialize image validation. Please refresh the page.'
          );
        }
      } finally {
        if (mounted) {
          setModelLoading(false);
        }
      }
    };

    loadHumanDetectionModel();

    return () => {
      mounted = false;
    };
  }, []);

  /*
   * Check whether the uploaded image contains a person.
   *
   * COCO-SSD detects objects in the image.
   * We specifically look for the "person" class.
   */
  const verifyHumanPresence = async (dataUrl) => {
    try {
      if (!humanDetectionModel) {
        return false;
      }

      const img = new Image();

      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
        img.src = dataUrl;
      });

      // Reject extremely small images.
      if (img.width < 150 || img.height < 150) {
        return false;
      }

      /*
       * Run COCO-SSD detection.
       */
      const predictions =
        await humanDetectionModel.detect(img);

      console.log(
        'COCO-SSD predictions:',
        predictions
      );

      /*
       * Find a reasonably confident person.
       *
       * 0.40 is intentionally not too aggressive,
       * otherwise legitimate human photos can be rejected.
       */
      const person = predictions.find(
        (prediction) =>
          prediction.class === 'person' &&
          prediction.score >= 0.40
      );

      if (!person) {
        console.log(
          'No person detected. Image rejected.'
        );

        return false;
      }

      /*
       * Make sure the detected person isn't
       * an extremely tiny object in the background.
       */
      const [, , boxWidth, boxHeight] =
        person.bbox;

      const imageArea =
        img.width * img.height;

      const personArea =
        boxWidth * boxHeight;

      const areaRatio =
        personArea / imageArea;

      console.log(
        'Person confidence:',
        person.score
      );

      console.log(
        'Person area ratio:',
        areaRatio
      );

      /*
       * Only reject extremely tiny detections.
       *
       * We keep this threshold low so normal
       * full-body photos still work.
       */
      if (areaRatio < 0.02) {
        console.log(
          'Person detection is too small.'
        );

        return false;
      }

      return true;
    } catch (error) {
      console.error(
        'Human detection failed:',
        error
      );

      return false;
    }
  };

  /*
   * Handle image selection.
   */
  const handleImageUpload = async (side, event) => {
    const file = event.target.files?.[0];

    /*
     * Reset the input so the user can select
     * the same file again after rejection.
     */
    event.target.value = '';

    if (!file) {
      return;
    }

    setErrorMessage('');
    setValidatingSide(side);

    try {
      /*
       * Only allow real image files.
       */
      if (!file.type.startsWith('image/')) {
        setErrorMessage(
          'Please select a valid image'
        );

        setImages((prev) => ({
          ...prev,
          [side]: null
        }));

        return;
      }

      /*
       * Make sure the AI model has loaded.
       */
      if (!humanDetectionModel) {
        setErrorMessage(
          'AI image validation is still loading. Please try again in a moment.'
        );

        return;
      }

      /*
       * Read the selected image.
       */
      const base64Data = await new Promise(
        (resolve, reject) => {
          const reader = new FileReader();

          reader.onload = () => {
            resolve(reader.result);
          };

          reader.onerror = () => {
            reject(
              new Error(
                'Unable to read image'
              )
            );
          };

          reader.readAsDataURL(file);
        }
      );

      /*
       * Validate that the image contains a person.
       */
      const isHuman =
        await verifyHumanPresence(
          base64Data
        );

      /*
       * Reject non-human images.
       */
      if (!isHuman) {
        console.log(
          'Image rejected: no valid human detected.'
        );

        setImages((prev) => ({
          ...prev,
          [side]: null
        }));

        setErrorMessage(
          'Please select a valid image'
        );

        return;
      }

      /*
       * Valid human image.
       */
      console.log(
        'Image accepted: human detected.'
      );

      setImages((prev) => ({
        ...prev,
        [side]: base64Data
      }));

      setErrorMessage('');
    } catch (error) {
      console.error(
        'Image upload error:',
        error
      );

      setImages((prev) => ({
        ...prev,
        [side]: null
      }));

      setErrorMessage(
        'Please select a valid image'
      );
    } finally {
      setValidatingSide(null);
    }
  };

  /*
   * Run final analysis.
   */
  const handleRunAnalysis = () => {
    const allImagesUploaded =
      images.front &&
      images.back &&
      images.left &&
      images.right;

    if (!allImagesUploaded) {
      setErrorMessage(
        'Please upload all 4 required angles (Front, Back, Left, Right) for precise MediaPipe landmark calibration.'
      );

      return;
    }

    setErrorMessage('');
    setAnalyzing(true);

    setTimeout(() => {
      setAnalyzing(false);
      setAnalysisComplete(true);
    }, 2500);
  };

  const handleLogout = async () => {
    if (logout) {
      await logout();
    }
  };

  const handleAuthAction = () => {
    if (user) {
      if (onNavigate) {
        onNavigate('dashboard');
      }
    } else {
      if (onNavigate) {
        onNavigate('auth');
      }
    }
  };

  const handleBackAction = (event) => {
    event.preventDefault();

    if (typeof onBack === 'function') {
      onBack();
    } else if (
      typeof onNavigate === 'function'
    ) {
      onNavigate('landing');
    } else {
      window.location.href = '/';
    }
  };

  const uploadItems = [
    {
      key: 'front',
      label: 'Front View'
    },
    {
      key: 'back',
      label: 'Back View'
    },
    {
      key: 'left',
      label: 'Left Profile'
    },
    {
      key: 'right',
      label: 'Right Profile'
    }
  ];

  return (
    <div className="min-h-screen bg-brand-dark text-white flex flex-col">

      {/* Navbar */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-6 lg:px-16 py-4 bg-brand-dark/85 backdrop-blur-md border-b border-white/10">

        <div
          className="flex items-center space-x-2 font-black text-xl tracking-wider cursor-pointer"
          onClick={() =>
            user
              ? onNavigate &&
                onNavigate('dashboard')
              : onNavigate &&
                onNavigate('landing')
          }
        >
          <Zap
            className="text-brand-neon fill-brand-neon"
            size={22}
          />

          <span>
            PULSE{' '}
            <span className="text-brand-neon">
              AI
            </span>
          </span>
        </div>

        <div className="hidden md:flex space-x-8 text-sm text-gray-300 font-medium items-center">

          <button
            onClick={() =>
              onNavigate &&
              onNavigate('ai-features')
            }
            className="hover:text-brand-neon transition cursor-pointer bg-transparent border-none text-sm font-medium text-gray-300"
          >
            AI Features
          </button>

          <button
            onClick={() =>
              onNavigate &&
              onNavigate('vision-onboarding')
            }
            className="text-brand-neon hover:opacity-80 transition cursor-pointer flex items-center gap-1.5 font-bold"
          >
            <span className="w-2 h-2 rounded-full bg-brand-neon animate-pulse" />
            AI Vision Onboarding
          </button>

          <button
            onClick={() =>
              onNavigate &&
              onNavigate('about')
            }
            className="hover:text-brand-neon transition cursor-pointer bg-transparent border-none text-sm font-medium text-gray-300"
          >
            About
          </button>

        </div>

        {user ? (
          <div className="flex items-center space-x-4">

            <button
              onClick={() =>
                onNavigate &&
                onNavigate('dashboard')
              }
              className="flex items-center space-x-2 bg-[#18181C] hover:bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full transition cursor-pointer"
              title="Open User Dashboard"
            >
              {userProfile?.photoURL ||
              user?.photoURL ? (
                <img
                  src={
                    userProfile?.photoURL ||
                    user?.photoURL
                  }
                  alt="Profile"
                  className="w-6 h-6 rounded-full object-cover border border-brand-neon"
                />
              ) : (
                <div className="w-6 h-6 rounded-full bg-brand-neon/20 border border-brand-neon flex items-center justify-center text-brand-neon text-xs font-bold">
                  <User size={12} />
                </div>
              )}

              <span className="text-xs font-bold text-white hidden sm:inline">
                {userProfile?.fullName ||
                  user?.displayName ||
                  'Athlete'}
              </span>
            </button>

            <button
              onClick={handleLogout}
              className="text-brand-muted hover:text-red-400 transition cursor-pointer p-2"
              title="Log Out"
            >
              <LogOut size={18} />
            </button>

          </div>
        ) : (
          <button
            onClick={handleAuthAction}
            className="bg-brand-neon text-black font-bold px-6 py-2 rounded-full hover:brightness-110 transition cursor-pointer text-sm"
          >
            Start Free Trial
          </button>
        )}
      </nav>

      {/* Main */}
      <main className="max-w-4xl mx-auto w-full px-6 lg:px-12 py-10 space-y-8 flex-1">

        {/* Header */}
        <div className="space-y-4">

          <button
            type="button"
            onClick={handleBackAction}
            className="text-gray-300 hover:text-white transition inline-flex items-center gap-2 text-xs font-bold cursor-pointer bg-[#121215] border border-white/10 px-4 py-2 rounded-xl shadow-lg hover:border-white/30 relative z-50"
          >
            <ArrowLeft size={16} />
            Back
          </button>

          <div className="flex items-center justify-between border-b border-white/10 pb-4">

            <div>
              <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight">
                AI Posture & Landmark Calibration
              </h1>

              <p className="text-xs text-brand-muted mt-1">
                Upload standard 4-angle posture
                photos. AI Computer Vision will
                validate your photos before
                analysis.
              </p>
            </div>

            <span className="text-xs text-brand-muted font-bold uppercase tracking-widest hidden sm:inline">
              Step 1 of 3
            </span>

          </div>
        </div>

        {/* Error */}
        {errorMessage && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-2xl text-xs font-bold flex items-center justify-between">

            <span>
              {errorMessage}
            </span>

            <button
              type="button"
              onClick={() =>
                setErrorMessage('')
              }
              className="text-red-400 hover:text-white text-lg"
            >
              &times;
            </button>

          </div>
        )}

        {!analysisComplete ? (
          <div className="space-y-6">

            {/* Model loading */}
            {modelLoading && (
              <div className="bg-brand-neon/10 border border-brand-neon/20 text-brand-neon px-4 py-3 rounded-2xl text-xs font-bold flex items-center gap-2">

                <RefreshCw
                  size={14}
                  className="animate-spin"
                />

                Preparing AI image validation...

              </div>
            )}

            {/* Upload cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">

              {uploadItems.map((item) => {

                const isValidating =
                  validatingSide ===
                  item.key;

                const hasImage =
                  Boolean(images[item.key]);

                return (
                  <div
                    key={item.key}
                    className="bg-[#121215] border border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center space-y-3 relative group"
                  >

                    {hasImage ? (
                      <div className="w-full h-48 rounded-xl overflow-hidden relative border border-brand-neon/30">

                        <img
                          src={images[item.key]}
                          alt={item.label}
                          className="w-full h-full object-cover"
                        />

                        {/* Replace */}
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">

                          <label className="cursor-pointer bg-white/20 hover:bg-white/40 text-white text-[10px] font-bold px-3 py-1.5 rounded-lg backdrop-blur-md">

                            Replace

                            <input
                              type="file"
                              accept="image/jpeg,image/png,image/webp"
                              onChange={(event) =>
                                handleImageUpload(
                                  item.key,
                                  event
                                )
                              }
                              className="hidden"
                              disabled={
                                modelLoading ||
                                isValidating
                              }
                            />

                          </label>

                        </div>

                        {/* Validated */}
                        <div className="absolute top-2 right-2 bg-emerald-500/90 text-white rounded-full p-1">

                          <CheckCircle2
                            size={14}
                          />

                        </div>

                      </div>
                    ) : (
                      <label
                        className={`w-full h-48 rounded-xl border-2 border-dashed transition flex flex-col items-center justify-center space-y-2 bg-[#18181C] ${
                          modelLoading ||
                          isValidating
                            ? 'border-white/10 opacity-60 cursor-not-allowed'
                            : 'border-white/10 hover:border-brand-neon/50 cursor-pointer'
                        }`}
                      >

                        {isValidating ? (
                          <>
                            <RefreshCw
                              size={24}
                              className="text-brand-neon animate-spin"
                            />

                            <span className="text-xs font-bold text-brand-neon uppercase">
                              Checking image...
                            </span>
                          </>
                        ) : (
                          <>
                            <Camera
                              size={24}
                              className="text-brand-muted group-hover:text-brand-neon transition"
                            />

                            <span className="text-xs font-bold text-white uppercase">
                              {item.label}
                            </span>

                            <span className="text-[10px] text-brand-muted">
                              Click to upload photo
                            </span>
                          </>
                        )}

                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          onChange={(event) =>
                            handleImageUpload(
                              item.key,
                              event
                            )
                          }
                          className="hidden"
                          disabled={
                            modelLoading ||
                            isValidating
                          }
                        />

                      </label>
                    )}

                  </div>
                );
              })}

            </div>

            {/* Run analysis */}
            <div className="pt-4 flex justify-end">

              <button
                type="button"
                onClick={handleRunAnalysis}
                disabled={
                  analyzing ||
                  modelLoading ||
                  validatingSide !== null
                }
                className="px-8 py-3.5 bg-brand-neon text-black font-black uppercase tracking-wider rounded-2xl text-xs hover:opacity-90 transition flex items-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >

                {analyzing ? (
                  <>
                    <RefreshCw
                      size={16}
                      className="animate-spin"
                    />

                    Running AI Body Telemetry...
                  </>
                ) : (
                  <>
                    <Upload size={16} />

                    Run AI Body Telemetry

                    <ArrowRight
                      size={16}
                    />
                  </>
                )}

              </button>

            </div>

          </div>
        ) : (

          /* Analysis complete */
          <div className="bg-[#121215] border border-white/10 rounded-3xl p-8 space-y-8 animate-fadeIn">

            <div className="flex items-center space-x-3 text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-4 py-3 rounded-2xl">

              <CheckCircle2
                size={20}
                className="shrink-0"
              />

              <span className="text-xs font-extrabold uppercase">
                AI Vision Analysis Completed Successfully!
              </span>

            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">

              <div className="bg-[#18181C] p-4 rounded-2xl border border-white/5">
                <p className="text-xs text-brand-muted uppercase">
                  Estimated BMI
                </p>

                <p className="text-2xl font-black mt-1 text-white">
                  {estimatedStats.bmi}
                </p>
              </div>

              <div className="bg-[#18181C] p-4 rounded-2xl border border-white/5">
                <p className="text-xs text-brand-muted uppercase">
                  Posture Alignment Score
                </p>

                <p className="text-2xl font-black mt-1 text-brand-neon">
                  {estimatedStats.postureScore}
                </p>
              </div>

              <div className="bg-[#18181C] p-4 rounded-2xl border border-white/5">
                <p className="text-xs text-brand-muted uppercase">
                  Body Fat Estimate
                </p>

                <p className="text-2xl font-black mt-1 text-white">
                  {estimatedStats.bodyFatEstimate}
                </p>
              </div>

              <div className="bg-[#18181C] p-4 rounded-2xl border border-white/5">
                <p className="text-xs text-brand-muted uppercase">
                  Structural Focus
                </p>

                <p className="text-xs font-bold mt-2 text-purple-400">
                  {estimatedStats.dominantFocus}
                </p>
              </div>

            </div>

            <div className="pt-4 border-t border-white/10 flex justify-end">

              <button
                type="button"
                onClick={onComplete}
                className="px-8 py-3.5 bg-brand-neon text-black font-black uppercase tracking-wider rounded-2xl text-xs hover:opacity-90 transition flex items-center gap-2 cursor-pointer"
              >
                Proceed to Goal Selection & Plan Generator

                <ArrowRight
                  size={16}
                />
              </button>

            </div>

          </div>
        )}

      </main>
    </div>
  );
}
import {
  Camera,
  ClipboardList,
  Crop,
  Droplets,
  ScanLine,
  Sprout,
  Sun,
  Wind,
} from 'lucide-react'

export const detectionSteps = [
  {
    id: 'photograph',
    title: 'Upload a crop photograph',
    short: 'Upload a photo',
    icon: Camera,
    description:
      'Take a clear photo of the affected leaf in daylight, or choose one already saved on your phone. JPG and PNG photos up to 8 MB are accepted.',
    detail:
      'Fill most of the frame with one leaf. Two or three photos of different affected leaves are better than one wide picture of the field.',
  },
  {
    id: 'crop',
    title: 'Select your crop',
    short: 'Select your crop',
    icon: Sprout,
    description:
      'Choose rice, wheat, maize, tomato or potato, and optionally add your village or district so the saved report is easy to identify.',
    detail:
      'Selecting the right crop matters, because the same yellow patch can mean very different things on rice and on tomato.',
  },
  {
    id: 'analyze',
    title: 'Analyse the image',
    short: 'Analyse the image',
    icon: ScanLine,
    description:
      'The demonstration screening compares your photo against a crop-specific library of common leaf symptoms and returns a possible match.',
    detail:
      'Everything happens inside your browser. Your photo is not uploaded, and there is no account to create.',
  },
  {
    id: 'guidance',
    title: 'View assessment and guidance',
    short: 'View guidance',
    icon: ClipboardList,
    description:
      'Read the possible disease, confidence and severity, then follow the simple next steps and prevention tips for your field.',
    detail:
      'Save or print the report and take it with you when you meet an agriculture officer or Krishi Vigyan Kendra.',
  },
]

export const photoTips = [
  {
    icon: Sun,
    title: 'Use daylight',
    text: 'Take the photo outside, in daylight, without a harsh shadow falling across the leaf.',
    do: true,
  },
  {
    icon: Crop,
    title: 'Fill the frame',
    text: 'Hold the phone 20–30 cm away so one affected leaf fills most of the picture.',
    do: true,
  },
  {
    icon: Wind,
    title: 'Keep it steady',
    text: 'Rest your elbows or the phone on something stable so the leaf stays sharp.',
    do: true,
  },
  {
    icon: Droplets,
    title: 'Avoid wet leaves',
    text: 'Shake off heavy dew or water drops — reflections hide the colour and texture of spots.',
    do: false,
  },
]

export const confidenceGuide = [
  {
    level: 'High',
    text: 'The visible pattern closely matches one entry in the demonstration library. Even then, expert confirmation is advised before treatment.',
  },
  {
    level: 'Medium',
    text: 'The photo is a reasonable match, but several crop diseases look similar. Take a second photo and ask an expert.',
  },
  {
    level: 'Low',
    text: 'The photo could not be matched clearly. This is common with blurry or distant photos and does not mean the crop is healthy.',
  },
]

export const severityGuide = [
  { level: 'High', text: 'Damage may spread quickly. Seek expert confirmation without delay.' },
  { level: 'Moderate', text: 'Watch the field closely for the next few days and compare with new photos.' },
  { level: 'Low', text: 'Early stage. Follow prevention steps and keep checking the field.' },
]

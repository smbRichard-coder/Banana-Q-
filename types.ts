// Supported aspect ratios by the Gemini API
export enum AspectRatio {
  Square = "1:1",
  Landscape = "16:9",
  Portrait = "9:16",
  StandardLandscape = "4:3",
  StandardPortrait = "3:4"
}

export enum ArtisticStyle {
  None = "No Style",
  Photorealistic = "Photorealistic",
  Anime = "Anime",
  ThreeDPixar = "3D Pixar",
  Cinematic = "Cinematic",
  Surreal = "Surreal",
  Watercolor = "Watercolor",
  Moebius = "Moebius",
  HyperRealistic = "Hyper-realistic",
  Cyberpunk = "Cyberpunk",
  OilPainting = "Oil Painting",
  Sketch = "Pencil Sketch"
}

export interface GenerationResult {
  imageUrl: string | null;
  error: string | null;
}
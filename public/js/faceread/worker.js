// Classic worker: MediaPipe's WASM loader uses importScripts.
// Two networks look at one still frame: where the face is (478 points), and
// which pixels are hair, skin, clothes or "other things worn".
self.exports = {}
importScripts('/vendor/mediapipe-0.10.32/vision.js')
let face, parts
self.onmessage = async ({ data }) => {
  try {
    if (data.type === 'load') {
      const files = await exports.FilesetResolver.forVisionTasks('/vendor/mediapipe-0.10.32/wasm')
      face = await exports.FaceLandmarker.createFromOptions(files, {
        baseOptions: { modelAssetPath: '/models/face_landmarker/face_landmarker.task', delegate: 'CPU' },
        runningMode: 'IMAGE', numFaces: 1,
      })
      parts = await exports.ImageSegmenter.createFromOptions(files, {
        baseOptions: { modelAssetPath: '/models/selfie_multiclass/selfie_multiclass_256x256.tflite', delegate: 'CPU' },
        runningMode: 'IMAGE', outputCategoryMask: true, outputConfidenceMasks: false,
      })
      self.postMessage({ type: 'ready' })
    } else if (data.type === 'frame') {
      try {
        const points = face.detect(data.bitmap).faceLandmarks[0] ?? null
        let mask = null, width = 0, height = 0
        if (points) {
          const seen = parts.segment(data.bitmap)
          width = seen.categoryMask.width
          height = seen.categoryMask.height
          mask = new Uint8Array(seen.categoryMask.getAsUint8Array())
          seen.close()
        }
        self.postMessage({ type: 'result', id: data.id, points, mask, width, height }, mask ? [mask.buffer] : [])
      } finally { data.bitmap.close() }
    }
  } catch (e) { self.postMessage({ type: 'error', message: String(e.message ?? e) }) }
}

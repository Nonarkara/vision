// Age and girl/boy guesses. The network is "tiny Xception" with the weights of
// face-api's AgeGenderNet (vladmandic/face-api 1.7.15, MIT), run on the
// TensorFlow.js this site already ships.

import { getTf } from '../ml/tf.js?v=1.36.0'

let loading = null
export function loadAgeNet() {
  loading ??= (async () => {
    const tf = await getTf()
    const res = await fetch('/models/age_gender/age_gender_model-weights_manifest.json')
    if (!res.ok) throw new Error('could not load the age model')
    const weights = await tf.io.loadWeights(await res.json(), '/models/age_gender/')
    return { tf, weights }
  })().catch((err) => { loading = null; throw err })
  return loading
}

/** `face` is a canvas holding the face alone. */
export async function guessAge(face) {
  const { tf, weights: w } = await loadAgeNet()
  const out = tf.tidy(() => {
    const conv = (x, name, stride) => tf.add(tf.conv2d(x, w[`${name}/filters`], stride, 'same'), w[`${name}/bias`])
    const sep = (x, name) => tf.add(tf.separableConv2d(x, w[`${name}/depthwise_filter`], w[`${name}/pointwise_filter`], [1, 1], 'same'), w[`${name}/bias`])
    const shrink = (x, name, relu = true) => {
      let y = sep(relu ? tf.relu(x) : x, `${name}/separable_conv0`)
      y = sep(tf.relu(y), `${name}/separable_conv1`)
      y = tf.maxPool(y, [3, 3], [2, 2], 'same')
      return tf.add(y, conv(x, `${name}/expansion_conv`, [2, 2]))
    }
    const keep = (x, name) => {
      let y = x
      for (let i = 0; i < 3; i++) y = sep(tf.relu(y), `${name}/separable_conv${i}`)
      return tf.add(y, x)
    }
    // Pad to a square, then 112 × 112, minus the training set's mean colour.
    const img = tf.browser.fromPixels(face).toFloat()
    const [h, wide] = img.shape
    const side = Math.max(h, wide)
    const square = img.pad([[Math.floor((side - h) / 2), Math.ceil((side - h) / 2)], [Math.floor((side - wide) / 2), Math.ceil((side - wide) / 2)], [0, 0]])
    let x = tf.image.resizeBilinear(square, [112, 112]).sub(tf.tensor1d([122.782, 117.001, 104.298])).div(255).expandDims(0)
    x = tf.relu(conv(x, 'entry_flow/conv_in', [2, 2]))
    x = shrink(x, 'entry_flow/reduction_block_0', false)
    x = shrink(x, 'entry_flow/reduction_block_1')
    x = keep(x, 'middle_flow/main_block_0')
    x = keep(x, 'middle_flow/main_block_1')
    x = shrink(x, 'exit_flow/reduction_block')
    x = tf.relu(sep(x, 'exit_flow/separable_conv'))
    const flat = tf.avgPool(x, [7, 7], [2, 2], 'valid').as2D(1, -1)
    const age = tf.add(tf.matMul(flat, w['fc/age/weights']), w['fc/age/bias'])
    const gender = tf.softmax(tf.add(tf.matMul(flat, w['fc/gender/weights']), w['fc/gender/bias']))
    return tf.concat([age, gender], 1)
  })
  const [age, male] = await out.data()
  out.dispose()
  return { age, male }
}

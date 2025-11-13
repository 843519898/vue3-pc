export function getPromiseWithResolvers() {
  let reject, resolve
  const promise = new Promise((resolve1, reject1) => {
    resolve = resolve1
    reject = reject1
  })
  return { promise, reject, resolve }
}

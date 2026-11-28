export async function resolve(specifier, context, next) {
  if (specifier.startsWith('three/addons/')) {
    return next(specifier.replace('three/addons/', 'three/examples/jsm/'), context);
  }
  return next(specifier, context);
}

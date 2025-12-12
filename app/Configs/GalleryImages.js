const importAll = (context) => context.keys().map((key) => context(key).default);

const photos = importAll(require.context('/Public/photos/gallery', true, /\.(?:jpg|jpeg|png|gif|webp)$/));

export default photos;
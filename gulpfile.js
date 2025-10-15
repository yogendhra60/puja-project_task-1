import gulp from 'gulp';
import nunjucksRender from 'gulp-nunjucks-render';
import plumber from 'gulp-plumber';
import browserSync from 'browser-sync';
const del = (await import('del')).default;

const bs = browserSync.create();

// Paths
const paths = {
  templates: {
    src: 'src/templates/*.njk',
    dest: 'dist/'
  },
  assets: {
    src: 'src/assets/**/*',
    dest: 'dist/assets/'
  }
};

// 🧹 Clean dist folder
export function clean() {
  return del(['dist']);
}

// 🧩 Render Nunjucks templates
export function templates() {
  return gulp.src(paths.templates.src)
    .pipe(plumber())
    .pipe(nunjucksRender({
      path: ['src/templates', 'src/templates/partials'],
      data: {
        // 👇 Add a base path variable for all templates
        basePath: './'
      }
    }))
    .pipe(gulp.dest(paths.templates.dest))
    .pipe(bs.stream());
}

// 📦 Copy all static assets (images, CSS, JS, etc.)
export function copyAssets() {
  return gulp.src(paths.assets.src)
    .pipe(gulp.dest(paths.assets.dest))
    .pipe(bs.stream());
}

// 💻 Local dev server with live reload
export function serve() {
  bs.init({
    server: { baseDir: 'dist' },
    port: 3000
  });

  gulp.watch('src/templates/**/*.njk', templates);
  gulp.watch('src/assets/**/*', copyAssets);
}

// 🏗️ Build task for deployment
export const build = gulp.series(
  clean,
  gulp.parallel(templates, copyAssets)
);

// 🧪 Default task for development
export default gulp.series(
  build,
  serve
);

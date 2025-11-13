const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const uglify = require('gulp-uglify');
const babel = require('gulp-babel');
const browserSync = require('browser-sync').create();

// Compilar SCSS para CSS
gulp.task('styles', () => {
    return gulp.src('src/css/**/*.scss')
        .pipe(sass({ outputStyle: 'compressed' }).on('error', sass.logError))
        .pipe(gulp.dest('dist/css'))
        .pipe(browserSync.stream());
});

// Transpilar e Minificar JavaScript
gulp.task('scripts', () => {
    return gulp.src('src/js/**/*.js')
        .pipe(babel({ presets: ['@babel/preset-env'] }))
        .pipe(uglify())
        .pipe(gulp.dest('dist/js'))
        .pipe(browserSync.stream());
});

// Servidor e Watch
gulp.task('serve', () => {
    browserSync.init({
        server: {
            baseDir: './src'
        }
    });

    gulp.watch('src/css/**/*.scss', gulp.series('styles'));
    gulp.watch('src/js/**/*.js', gulp.series('scripts'));
    gulp.watch('src/*.html').on('change', browserSync.reload);
});

// Tarefa Padrão
gulp.task('default', gulp.parallel('styles', 'scripts', 'serve'));


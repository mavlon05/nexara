<template>
  <div class="relative w-full h-[900px] min-h-screen: mt-[-80px] overflow-hidden">
    <video
        autoplay
        muted
        loop
        playsinline
        class="absolute top-0 left-0 w-full h-full object-cover z-0"
    >
      <source class="" src="https://sgjksnpjllcugasriejo.supabase.co/storage/v1/object/sign/videos/header.mp4?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9lYThhYmE0OS1lY2MyLTQ3MDMtODc4Ny0zZTdmNGJkY2I5YzkiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJ2aWRlb3MvaGVhZGVyLm1wNCIsImlhdCI6MTc1NDY1MDA3NiwiZXhwIjoxNzg2MTg2MDc2fQ.qnQ9Q9qPgEmlR85a69yN4oxi6kkHnMWFoMEyB6uBrUM" type="video/mp4" />
    </video>
    <div class="absolute top-0 left-0 w-full h-full bg-black/35 z-10"></div>

    <div class="absolute top-0 left-0 w-full h-full z-10 animate-lines opacity-20 pointer-events-none"></div>
    <div class="relative z-20">
      <slot />
    </div>
  </div>
</template>

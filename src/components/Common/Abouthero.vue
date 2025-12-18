  <template>
    <div class="mt-24 text-center relative">
      <h1 data-aos="fade-down" class="text-5xl font-semibold font-mono">{{ $t("aboutUs.title") }}</h1>
      <p data-aos="fade-down" class="mb-6">{{ $t("aboutUs.text") }}</p>

      <div data-aos="fade-up" class="relative w-full max-w-[1100px] mx-auto mt-10 rounded-xl  overflow-hidden aspect-video sm:h-[400px] md:h-[500px] lg:h-[600px]">
        <div class="w-full h-full p-4 sm:p-8">
          <div class="relative w-full h-full rounded-xl overflow-hidden">
            <video
                class="w-full h-full object-cover"
                autoplay
                muted
                loop
                playsinline
            >
              <source src="https://sgjksnpjllcugasriejo.supabase.co/storage/v1/object/sign/videos/about_us.mp4?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9lYThhYmE0OS1lY2MyLTQ3MDMtODc4Ny0zZTdmNGJkY2I5YzkiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJ2aWRlb3MvYWJvdXRfdXMubXA0IiwiaWF0IjoxNzU0NjQ5OTgyLCJleHAiOjE3ODYxODU5ODJ9.7q3GaiIAvKt-7Wfax5VCPwKYU4dnkWmO72Zo1hWEQYs" type="video/mp4" />
            </video>

            <div class="absolute top-0 left-0 w-full h-full z-[1]"></div>

            <div class="absolute inset-0 z-[2] flex flex-col items-center justify-center text-center px-4">
              <img
                  class="w-40 sm:w-56 md:w-80 lg:w-[455px] h-auto mb-4"
                  src="@/components/icons/Logokotta.png"
                  alt="ss"
              />
              <h1 class="font-medium text-gray-300 text-xl sm:text-2xl md:text-4xl lg:text-5xl">
                Global Software IT Company
              </h1>

            </div>
          </div>
        </div>
      </div>
    </div>
  </template>



<style scoped>
.about-bg {
  background-image: url('@/assets/image/aboutbackround.png');
}
</style>
<script setup lang="ts">
</script>
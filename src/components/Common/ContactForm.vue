<template>
  <section id="contact">
    <div class="flex items-center justify-center mt-96 bg-[#F8F9FA] py-16 px-4">
      <div data-aos="fade-up"
          class="w-full max-w-[720px] p-8 rounded-2xl -mt-96 shadow-xl bg-gradient-to-t from-[#EDE9FE] via-white to-[#f2e4fb]"
      >
        <h1 class="text-4xl font-bold text-center mb-2 text-gray-800">
          {{ $t("contactForm.title") }}
        </h1>
        <p class="text-center text-gray-600 mb-6">
          {{ $t("contactForm.text") }}
        </p>

        <div v-if="error" class="text-red-600 text-center font-medium mb-4">
          {{ error }}
        </div>
        <div v-if="success" class="text-green-600 text-center font-medium mb-4">
          {{ success }}
        </div>

        <form @submit.prevent="handleSubmit" class="space-y-5" novalidate>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label class="block text-lg font-semibold text-gray-900 mb-2">{{ $t("contactForm.name") }}</label>
              <input
                  v-model="name"
                  type="text"
                  placeholder="Your full name"
                  class="form-input"
                  autocomplete="name"
              />
            </div>

            <div>
              <label class="block text-lg font-semibold text-gray-900 mb-2">{{ $t("contactForm.number") }}</label>
              <input
                  v-model="phone"
                  type="tel"
                  placeholder="93 123 45 67"
                  class="form-input"
                  autocomplete="tel"
                  @input="onPhoneInput"
                  @keydown="onPhoneKeyDown"
                  maxlength="13"
              />
              <p class="text-xs text-gray-500 mt-1">
                Format: XX 123 45 67
              </p>
            </div>
          </div>

          <div>
            <label class="block text-lg font-semibold text-gray-900 mb-2">{{ $t("contactForm.email") }}</label>
            <input
                v-model="email"
                type="email"
                placeholder="example@mail.com"
                class="form-input"
                autocomplete="email"
            />
          </div>

          <div>
            <label class="block text-lg font-semibold text-gray-900 mb-2">{{ $t("contactForm.message") }}</label>
            <textarea
                v-model="message"
                placeholder="Write your message here..."
                rows="4"
                class="w-full px-4 py-3 bg-white border resize-none border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500 focus:outline-none transition"
            ></textarea>
          </div>

          <div class="flex justify-center">
            <button
                type="submit"
                :disabled="loading"
                class="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-8 rounded-lg transition duration-300 disabled:opacity-60"
            >
              <span v-if="loading">{{ $t("contactForm.ifMessage") }}</span>
              <span v-else>{{ $t("contactForm.sendMessage") }}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, nextTick } from "vue";

const name = ref("");
const phone = ref("");
const email = ref("");
const message = ref("");
const error = ref("");
const success = ref("");
const loading = ref(false);

// Sizning Telegram Bot token va chat ID ni shu yerga qo'ying
const botToken = "8274497289:AAERUWv3kDodOkPVrJLAqD9uz7HJgdWpYBo";
const chatId = "8023654431";

// Qo'llab-quvvatlanadigan kodlar ro'yxati
const supportedCodes = [
  "91", "33", "90", "93", "99", "88", "55",
  "50", "75", "71", "77", "95", "97", "20", "66", "94"
];

const defaultCode = "93";

// Matnni xavfsiz qilish (HTML injection dan himoya)
const sanitizeMessage = (text) => {
  if (!text) return "";
  return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
};

// Telefon raqamini validatsiya qilish (XX 123 45 67 formatida va qo'llab-quvvatlangan kod bilan)
const isPhoneValid = (p) => {
  if (!p) return false;
  const re = new RegExp(`^(${supportedCodes.join("|")})\\s\\d{3}\\s\\d{2}\\s\\d{2}$`);
  return re.test(p);
};

// Email validatsiyasi
const isEmailValid = (e) => {
  if (!e) return false;
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(e.toLowerCase());
};

// Telefon inputga faqat raqam, backspace, o'ng/chap o'q, delete ruxsat etish
const onPhoneKeyDown = (e) => {
  if (!/[0-9]|Backspace|ArrowLeft|ArrowRight|Delete/.test(e.key)) {
    e.preventDefault();
  }
  // Kodning birinchi ikkita raqamida backspace ni bloklash (kodni o'zgartirmaslik uchun)
  if (e.target.selectionStart < 2 && e.key === "Backspace") {
    e.preventDefault();
  }
};

// Telefon raqamini formatlash va kodni tekshirish
const onPhoneInput = (e) => {
  let val = e.target.value;
  const cursorPos = e.target.selectionStart;

  let digits = val.replace(/[^0-9]/g, "");

  // Kodni olish
  let currentCode = digits.substring(0, 2);

  // Agar kod qo'llab-quvvatlanmasa, defaultCode bilan almashtirish (faqat 2+ raqam bo'lsa)
  if (digits.length >= 2 && !supportedCodes.includes(currentCode)) {
    digits = defaultCode + digits.substring(2);
  }

  // Maksimal 9 ta raqam (2 kod + 7 raqam)
  if (digits.length > 9) digits = digits.slice(0, 9);

  // Formatlash: XX 123 45 67
  let formatted = digits.substring(0, 2);
  if (digits.length > 2) formatted += " " + digits.substring(2, 5);
  if (digits.length > 5) formatted += " " + digits.substring(5, 7);
  if (digits.length > 7) formatted += " " + digits.substring(7, 9);

  phone.value = formatted;

  nextTick(() => {
    // Kursor pozitsiyasini saqlash
    if (cursorPos < 2) {
      e.target.setSelectionRange(cursorPos, cursorPos);
    } else {
      const addedChars = Math.floor((digits.length - 1) / 3);
      e.target.setSelectionRange(cursorPos + addedChars, cursorPos + addedChars);
    }
  });
};

// Formani yuborish
const handleSubmit = async () => {
  error.value = "";
  success.value = "";

  const nm = name.value.trim();
  const ph = phone.value.trim();
  const em = email.value.trim();
  const msg = message.value.trim();

  if (!nm) {
    error.value = "Please fill in your name.";
    return;
  }
  if (!ph) {
    error.value = "Please enter your phone number.";
    return;
  }
  if (!isPhoneValid(ph)) {
    error.value = "Invalid phone number format or unsupported code. Example: 93 123 45 67";
    return;
  }
  if (!em) {
    error.value = "Please enter your email address.";
    return;
  }
  if (!isEmailValid(em)) {
    error.value = "Invalid email format. Please enter a correct email.";
    return;
  }
  if (!msg) {
    error.value = "Please write your message.";
    return;
  }

  loading.value = true;

  const telegramMessage = `
<b>📩 New message:</b>
👤 <b>Name:</b> ${sanitizeMessage(nm)}
📞 <b>Phone:</b> ${sanitizeMessage(ph)}
📧 <b>Email:</b> ${sanitizeMessage(em)}
📝 <b>Message:</b> ${sanitizeMessage(msg)}
  `;

  try {
    const res = await fetch(
        `https://api.telegram.org/bot${botToken}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: chatId,
            text: telegramMessage,
            parse_mode: "HTML",
          }),
        }
    );

    const data = await res.json();

    if (data.ok) {
      success.value = "Your message was sent successfully!";
      name.value = "";
      phone.value = "";
      email.value = "";
      message.value = "";
    } else {
      throw new Error(data.description || "Error occurred while sending message");
    }
  } catch (err) {
    console.error("Telegram error:", err);
    error.value = `Error: ${err.message || "Server connection problem"}. Please try again later.`;
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
.form-input {
  width: 100%;
  height: 48px;
  padding: 0 14px;
  background: white;
  border: 1.5px solid #d1d5db;
  border-radius: 0.75rem;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);
  font-size: 1rem;
  outline: none;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
}
.form-input:focus {
  border-color: #7c3aed;
  box-shadow: 0 0 0 3px #c4b5fd;
}
textarea {
  font-family: inherit;
  font-size: 1rem;
}
</style>

<template>
  <div class="w-[400px] bg-white px-7 py-3 rounded-lg h-[300px]">
    <canvas ref="canvasRef"></canvas>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref, watch } from 'vue'
import { Chart, registerables } from 'chart.js'

Chart.register(...registerables)

const props = defineProps<{
  data: Array<any>
  index: string
  categories: string[]
  yFormatter?: (tick: number | string, index: number) => string
}>()

const canvasRef = ref<HTMLCanvasElement | null>(null)
let chartInstance: Chart | null = null

const renderChart = () => {
  if (!canvasRef.value) return

  if (chartInstance) {
    chartInstance.destroy()
  }

  const labels = props.data.map(item => item[props.index])
  const datasets = props.categories.map((category, i) => ({
    label: category,
    data: props.data.map(item => item[category]),
    backgroundColor: i % 2 === 0 ? '#5356f6' : '#8253e3', // Indigo / Pink
    borderRadius: 6,
    barThickness: 5,
  }))

  chartInstance = new Chart(canvasRef.value.getContext('2d')!, {
    type: 'bar',
    data: {
      labels,
      datasets,
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          position: 'bottom',
          labels: {
            color: '#374151',
            font: {
              size: 12,
            },
          },
        },
      },
      scales: {
        y: {
          ticks: {
            callback: props.yFormatter ?? ((v: number) => `${v}`),
            color: '#6B7280',
            font: {
              size: 12,
            },
          },
          grid: {
            color: '#E5E7EB',
          },
        },
        x: {
          ticks: {
            color: '#6B7280',
            font: {
              size: 12,
            },
          },
          grid: {
            display: false,
          },
        },
      },
    },
  })
}

onMounted(renderChart)
onBeforeUnmount(() => {
  if (chartInstance) {
    chartInstance.destroy()
  }
})

watch(() => props.data, renderChart, { deep: true })
</script>

<style scoped>
</style>

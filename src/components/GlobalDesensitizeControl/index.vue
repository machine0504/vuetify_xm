<!-- components/GlobalDesensitizeControl.vue -->
<template>
  <div
    class="global-desensitize-control"
    :style="{ right: posX + 'px', bottom: posY + 'px' }"
    @mousedown="startDrag"
    @touchstart.prevent="startDrag"
  >
    <transition name="fade">
      <div v-if="showAll" key="show" class="control-icon">
        <span class="open">👁️</span>
        <span class="tip">脱敏信息已展示</span>
      </div>
      <div v-else key="hide" class="control-icon">
        <span class="close">🔒</span>
        <span class="tip">点击查看脱敏信息</span>
      </div>
    </transition>
  </div>
</template>

<script>
export default {
  data() {
    return {
      posX: 30,
      posY: 30,
      startX: 0,
      startY: 0,
      initialX: 0,  // 新增初始位置记录
      initialY: 0,
      controlWidth: 0,
      controlHeight: 0,
      dragging: false
    }
  },

  mounted() {
    this.adjustPosition()
  },

  computed: {
    showAll() {
      return this.$store.getters['desensitize/isShowAll']
    }
  },

  methods: {
    adjustPosition() {
      const el = this.$el
      const rect = el.getBoundingClientRect()
      const viewportWidth = window.innerWidth
      const viewportHeight = window.innerHeight

      this.posX = Math.max(
        0,
        Math.min(this.posX, viewportWidth - rect.width)
      )
      this.posY = Math.max(
        0,
        Math.min(this.posY, viewportHeight - rect.height)
      )
    },

    startDrag(event) {
      const el = this.$el
      const rect = el.getBoundingClientRect()
      this.controlWidth = rect.width
      this.controlHeight = rect.height

      const isTouch = event.type === 'touchstart'
      const clientX = isTouch ? event.touches[0].clientX : event.clientX
      const clientY = isTouch ? event.touches[0].clientY : event.clientY

      this.dragging = true
      this.startX = clientX
      this.startY = clientY
      this.initialX = this.posX  // 记录初始位置
      this.initialY = this.posY

      const moveEvent = isTouch ? 'touchmove' : 'mousemove'
      const upEvent = isTouch ? 'touchend' : 'mouseup'

      const onMove = (e) => {

        if (!this.dragging) return
        
        const currentX = isTouch ? e.touches[0].clientX : e.clientX
        const currentY = isTouch ? e.touches[0].clientY : e.clientY
        const deltaX = currentX - this.startX
        const deltaY = currentY - this.startY

        const viewportWidth = window.innerWidth
        const viewportHeight = window.innerHeight

        let newPosX = this.posX - deltaX
        let newPosY = this.posY - deltaY

        // Boundary constraints
        newPosX = Math.max(0, Math.min(newPosX, viewportWidth - this.controlWidth))
        newPosY = Math.max(0, Math.min(newPosY, viewportHeight - this.controlHeight))

        this.posX = newPosX
        this.posY = newPosY

        this.startX = currentX
        this.startY = currentY

        if (isTouch) e.preventDefault()
      }

      const onUp = () => {
        this.dragging = false
        
        // 计算移动距离
        const deltaX = Math.abs(this.posX - this.initialX)
        const deltaY = Math.abs(this.posY - this.initialY)
        const distance = Math.sqrt(deltaX ** 2 + deltaY ** 2)
        
        // 小于5px视为点击
        if (distance < 5) {
            this.toggleDisplay()
        }

        document.removeEventListener(moveEvent, onMove)
        document.removeEventListener(upEvent, onUp)
      }

      document.addEventListener(moveEvent, onMove, { passive: false })
      document.addEventListener(upEvent, onUp)
    },

    toggleDisplay() {
      this.$store.commit('desensitize/TOGGLE_DISPLAY')
    }
  }
}
</script>

<style scoped>
.global-desensitize-control {
  position: fixed;
  z-index: 9999;
  cursor: pointer;
  transition: transform 0.2s;
  user-select: none;
}

.global-desensitize-control:active {
  transition: none;
}

.control-icon {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px;
  background: rgba(255,255,255,0.9);
  border-radius: 24px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.1);
  transition: all 0.3s;
}

.control-icon:hover {
  transform: scale(1.05);
}

.tip {
  font-size: 14px;
  color: #666;
}

.open { color: #67C23A; }
.close { color: #F56C6C; }

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s;
}
.fade-enter, .fade-leave-to {
  opacity: 0;
}
</style>
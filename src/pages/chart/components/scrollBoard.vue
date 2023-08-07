<template>
  <div id="scroll-board" @click="goPage">
    <dv-scroll-board :config="config" />
  </div>
</template>

<script>
export default {
  name: 'ScrollBoard',
  data() {
    return {
      config: {
        header: ['交易时间', '业务编号', '成交总价'],
        data: [
          ['2023-07-01 19:25:00', '2023070100001', '1075000'],
          ['2023-07-02 17:25:00', '2023070200001', '1075000'],
          ['2023-07-03 16:25:00', '2023070300001', '1075000'],
          ['2023-07-04 15:25:00', '2023070400001', '1075000'],
          ['2023-07-05 14:25:00', '2023070500001', '1075000'],
          ['2023-07-06 13:25:00', '2023070600001', '1075000'],
          ['2023-07-07 12:25:00', '2023070700001', '1075000'],
          ['2023-07-08 11:25:00', '2023070800001', '1075000'],
          ['2023-07-09 10:25:00', '2023070900001', '1075000'],
          ['2023-07-10 09:25:00', '2023071000001', '1075000'],
        ],
        rowNum: 7,
        headerBGC: '#1981f6',
        headerHeight: 45,
        oddRowBGC: 'rgba(0, 44, 81, 0.8)',
        evenRowBGC: 'rgba(10, 29, 50, 0.8)',
        waitTime:5000,
        align:['center','center','center']
      },
    }
  },
  created(){
    this.config.data.reverse()
  },
  methods:{
    goPage(){
      this.$router.push('chart_scroll')
    }
  }
}
</script>

<style lang="scss" scoped>
#scroll-board {
  width: 50%;
  box-sizing: border-box;
  margin-left: 20px;
  height: 100%;
  overflow: hidden;
  cursor: pointer;
}
</style>
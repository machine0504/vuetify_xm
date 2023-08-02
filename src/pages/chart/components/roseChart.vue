<template>
  <div id="rose-chart">
    <div class="rose-chart-title">区县成交总价分布</div>
    <dv-charts :option="option" />
    <!-- <dv-active-ring-chart :config="BtObj" style="width: 300px; height: 300px" /> -->
  </div>
</template>

<script>
export default {
  name: 'RoseChart',
  data() {
    return {
      option: {},
      BtObj: {
        data: [
          {
            name: '射阳县',
            value: 25,
          },
          {
            name: '亭湖区',
            value: 56,
          },
          {
            name: '盐都区',
            value: 78,
          },
          {
            name: '大丰区',
            value: 34,
          },
          {
            name: '东台市',
            value: 26,
          },
        ],
      },
    }
  },
  methods: {
    createData() {
      const { randomExtend } = this

      this.option = {
        series: [
          {
            type: 'pie',
            radius: '55%',
            center: ['50%', '50%'],
            roseSort: false,
            data: [
              { name: '射阳县', value: randomExtend(40, 70) },
              { name: '亭湖区', value: randomExtend(20, 30) },
              { name: '盐都区', value: randomExtend(10, 50) },
              { name: '大丰区', value: randomExtend(40, 50) },
              { name: '东台市', value: randomExtend(20, 30) },
            ],
            insideLabel: {
              show: false,
            },
            outsideLabel: {
              formatter: '{name} {percent}%',
              labelLineEndLength: 20,
              style: {
                fill: '#fff',
              },
              labelLineStyle: {
                stroke: '#fff',
              },
            },
            roseType: true,
          },
        ],
      }
    },
    randomExtend(minNum, maxNum) {
      if (arguments.length === 1) {
        return parseInt(Math.random() * minNum + 1, 10)
      } else {
        return parseInt(Math.random() * (maxNum - minNum + 1) + minNum, 10)
      }
    },
  },
  mounted() {
    const { createData } = this

    createData()

    setInterval(createData, 30000)
  },
}
</script>

<style lang="scss" scoped>
#rose-chart {
  width: 30%;
  height: 100%;
  background-color: rgba(6, 30, 93, 0.5);
  border-top: 2px solid rgba(1, 153, 209, 0.5);
  box-sizing: border-box;

  .rose-chart-title {
    height: 50px;
    font-weight: bold;
    text-indent: 20px;
    font-size: 20px;
    display: flex;
    align-items: center;
  }

  // .dv-charts-container {
  //   height: calc('100% - 50px');
  // }
}
</style>
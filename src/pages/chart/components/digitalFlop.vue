<template>
  <div id="digital-flop">
    <div
      class="digital-flop-item"
      v-for="item in digitalFlopData"
      :key="item.title"
    >
      <div class="digital-flop-title">{{ item.title }}</div>
      <div class="digital-flop">
        <dv-digital-flop
          :config="item.number"
          style="width: 100px; height: 50px"
        />
        <div class="unit">{{ item.unit }}</div>
      </div>
    </div>

    <dv-decoration-10 />
  </div>
</template>

<script>
export default {
  name: 'DigitalFlop',
  data() {
    return {
      digitalFlopData: [],
      getData: null,
      timer: null,
    }
  },
  //   created() {
  //     this.$http.post('/flinkStream/restTodaySum', {}).then((res) => {
  //       console.log(res)
  //       if (res) {
  //         this.getData = res
  //       }
  //     })
  //   },
  methods: {
    createData(res) {
      //   const { this.randomExtend } = this

      this.digitalFlopData = [
        {
          title: '成交面积',
          number: {
            number: [
              res.sumJzmj
                ? this.randomExtend(0, 0, res.sumJzmj)
                : this.randomExtend(20000, 30000),
            ],
            content: '{nt}',
            textAlign: 'right',
            style: {
              fill: '#4d99fc',
              fontWeight: 'bold',
            },
          },
          unit: '㎡',
        },
        {
          title: '均价',
          number: {
            number: [
              res.pjjg
                ? this.randomExtend(0, 0, res.pjjg)
                : this.randomExtend(20000, 30000),
            ],
            content: '{nt}',
            textAlign: 'right',
            style: {
              fill: '#f46827',
              fontWeight: 'bold',
            },
          },
          unit: '元/㎡',
        },
        {
          title: '总价',
          number: {
            number: [
              res.sumCjjg
                ? this.randomExtend(0, 0, res.sumCjjg / 10000)
                : this.randomExtend(20000, 30000),
            ],
            content: '{nt}',
            textAlign: 'right',
            style: {
              fill: '#40faee',
              fontWeight: 'bold',
            },
          },
          unit: '万元',
        },
        {
          title: '最高成交单价',
          number: {
            number: [
              res.maxPjjg
                ? this.randomExtend(0, 0, res.maxPjjg)
                : this.randomExtend(20000, 30000),
            ],
            content: '{nt}',
            textAlign: 'right',
            style: {
              fill: '#4d99fc',
              fontWeight: 'bold',
            },
          },
          unit: '元/㎡',
        },
        {
          title: '最低成交单价',
          number: {
            number: [
              res.minPjjg
                ? this.randomExtend(0, 0, res.minPjjg)
                : this.randomExtend(20000, 30000),
            ],
            content: '{nt}',
            textAlign: 'right',
            style: {
              fill: '#f46827',
              fontWeight: 'bold',
            },
          },
          unit: '元/㎡',
        },
        {
          title: '最高成交金额',
          number: {
            number: [
              res.maxCjjg
                ? this.randomExtend(0, 0, res.maxCjjg/10000)
                : this.randomExtend(20000, 30000),
            ],
            content: '{nt}',
            textAlign: 'right',
            style: {
              fill: '#40faee',
              fontWeight: 'bold',
            },
          },
          unit: '万元',
        },
        {
          title: '最低成交金额',
          number: {
            number: [
              res.minCjjg
                ? this.randomExtend(0, 0, res.minCjjg/10000)
                : this.randomExtend(20000, 30000),
            ],
            content: '{nt}',
            textAlign: 'right',
            style: {
              fill: '#4d99fc',
              fontWeight: 'bold',
            },
          },
          unit: '万元',
        },
      ]
    },
    randomExtend(minNum, maxNum, value) {
      if (value) {
        // alert(parseInt(Math.floor(value)))
        return parseInt(Math.floor(value))
      } else {
        if (arguments.length === 1) {
          return parseInt(Math.random() * minNum + 1, 10)
        } else {
          return parseInt(Math.random() * (maxNum - minNum + 1) + minNum, 10)
        }
      }
    },
  },
  mounted() {
    // const { createData } = this

    // createData()

    // setInterval(createData, 30000)
    // this.timer = setInterval(() => {
    this.$http.post('/flinkStream/restTodaySum', {}).then((res) => {
      console.log(res)
      if (res) {
        this.getData = res
        this.createData(this.getData)
      }
    })
    // }, 3000)
  },
  //   destroyed(){
  //     clearInterval(this.timer)
  //   }
}
</script>

<style lang="scss" scoped>
#digital-flop {
  position: relative;
  height: 10%;
  flex-shrink: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: rgba(6, 30, 93, 0.5);

  .dv-decoration-10 {
    position: absolute;
    width: 95%;
    left: 2.5%;
    height: 5px;
    bottom: 0px;
  }

  .digital-flop-item {
    width: 11%;
    height: 80%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    border-left: 3px solid rgb(6, 30, 93);
    border-right: 3px solid rgb(6, 30, 93);
  }

  .digital-flop-title {
    font-size: 20px;
    margin-bottom: 20px;
  }

  .digital-flop {
    display: flex;
  }

  .unit {
    margin-left: 10px;
    display: flex;
    align-items: flex-end;
    box-sizing: border-box;
    padding-bottom: 13px;
  }
}
</style>
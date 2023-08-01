<template>
  <div id="ranking-board">
    <template v-if="topSelVal == '商品房业务统计'">
      <div class="ranking-board-title">开发企业成交套数排行</div>
      <div class="ranking-board-more">点击更多</div>
      <dv-scroll-ranking-board :config="config" />
    </template>
    <template v-else>
      <div class="ranking-board-title">经纪企业成交套数排行</div>
      <div class="ranking-board-more">点击更多</div>
      <dv-scroll-ranking-board :config="config1" />
    </template>
  </div>
</template>
<script>
export default {
  name: 'RankingBoard',
  data() {
    return {
      config: {
        data: [
          {
            name: '盐城世茂房地产开发有限公司1',
            value: 55,
          },
          {
            name: '盐城世茂房地产开发有限公司2',
            value: 120,
          },
          {
            name: '盐城世茂房地产开发有限公司3',
            value: 78,
          },
          {
            name: '盐城世茂房地产开发有限公司4',
            value: 66,
          },
          {
            name: '盐城世茂房地产开发有限公司5',
            value: 80,
          },
          {
            name: '盐城世茂房地产开发有限公司6',
            value: 45,
          },
          {
            name: '盐城世茂房地产开发有限公司7',
            value: 29,
          },
          {
            name: '盐城世茂房地产开发有限公司8',
            value: 29,
          },
          {
            name: '盐城世茂房地产开发有限公司9',
            value: 29,
          },
        ],
        rowNum: 9,
      },
      config1: {
        data: [
          {
            name: '盐城富房不动产交易有限公司1',
            value: 55,
          },
          {
            name: '盐城富房不动产交易有限公司2',
            value: 120,
          },
          {
            name: '盐城富房不动产交易有限公司3',
            value: 78,
          },
          {
            name: '盐城富房不动产交易有限公司4',
            value: 66,
          },
          {
            name: '盐城富房不动产交易有限公司5',
            value: 80,
          },
          {
            name: '盐城富房不动产交易有限公司6',
            value: 45,
          },
          {
            name: '盐城富房不动产交易有限公司7',
            value: 29,
          },
          {
            name: '盐城富房不动产交易有限公司8',
            value: 29,
          },
          {
            name: '盐城富房不动产交易有限公司9',
            value: 29,
          },
        ],
        rowNum: 9,
      },
    }
  },
  props: {
    topSelVal: {
      type: String,
      default: '商品房业务统计',
    },
  },
  created() {
    this.$http.post('/flinkStream/restKfqyCount', {}).then((res) => {
      console.log(res)
    })
  },
}
</script>

<style lang="scss" scoped>
#ranking-board {
  width: 20%;
  box-shadow: 0 0 3px blue;
  display: flex;
  flex-direction: column;
  background-color: rgba(6, 30, 93, 0.5);
  border-top: 2px solid rgba(1, 153, 209, 0.5);
  box-sizing: border-box;
  padding: 0px 30px;
  .ranking-board-title {
    font-weight: bold;
    height: 50px;
    display: flex;
    align-items: center;
    font-size: 20px;
  }
  .ranking-board-more{
    width: 100%;
    text-align: end;
    color: #ccc;
    cursor: pointer;
  }
  .dv-scroll-ranking-board {
    flex: 1;
  }
}
</style>
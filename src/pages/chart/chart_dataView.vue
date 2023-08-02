<template>
  <div id="data-view">
    <dv-loading v-if="loading">加载中...</dv-loading>
    <dv-full-screen-container v-else>
      <top-header @dialogFn="dialogFun" :item="topSelVal"/>
      <div class="main-content">
        <digital-flop />
        <div class="block-left-right-content">
          <ranking-board :topSelVal="topSelVal" />
          <div class="block-top-bottom-content">
            <div class="block-top-content">
              <rose-chart />
              <water-level-chart />
              <scroll-board />
            </div>
            <cards />
          </div>
        </div>
      </div>
    </dv-full-screen-container>
    <div style="z-index: 999; width: 100%; height: 100%">
      <v-dialog v-model="dialog" persistent max-width="600px">
        <v-card>
          <v-card-title>
            <span class="text-h5">界面设置</span>
          </v-card-title>
          <v-card-text>
            <v-container>
              <v-row>
                <v-col
                  cols="12"
                  style="display: flex; justify-content: flex-end"
                >
                  <v-switch
                    v-model="fullScreen"
                    label="开启全屏"
                    color="success"
                    value="开启全屏"
                    hide-details
                    @change="swtichChange"
                    dense
                    style="color: #fff"
                  ></v-switch>
                </v-col>
                <v-col cols="12">
                  <bit-select
                    :items="items"
                    itemValue="value"
                    itemText="text"
                    v-model="item"
                    dark
                    label="查询数据来源"
                  ></bit-select>
                </v-col>
                <v-col cols="12">
                  <v-menu
                    ref="menu"
                    v-model="menu"
                    :close-on-content-click="false"
                    :return-value.sync="date"
                    transition="scale-transition"
                    offset-y
                    bottom
                    min-width="initial !important"
                    max-width="100%"
                    origin="center center"
                  >
                    <template v-slot:activator="{ on, attrs }">
                      <v-text-field
                        class="bit-input-com bit-date-com"
                        v-model="date"
                        append-icon="mdi-calendar-month"
                        readonly
                        v-bind="attrs"
                        v-on="on"
                        persistent-hint
                        hide-details="auto"
                        :prefix="'查询数据月份'"
                        :placeholder="'请选择查询数据月份'"
                        :clearable="true"
                      ></v-text-field>
                    </template>
                    <v-date-picker
                      v-model="date"
                      type="month"
                      no-title
                      scrollable
                      locale="zh-cn"
                    >
                      <v-spacer></v-spacer>
                      <v-btn text color="error" @click="menu = false">
                        取消
                      </v-btn>
                      <v-btn
                        text
                        color="success"
                        @click="$refs.menu.save(date)"
                      >
                        确认
                      </v-btn>
                    </v-date-picker>
                  </v-menu>
                </v-col>
                <v-col cols="12">
                  <bit-date
                    label="查询开始时间"
                    v-model="startTime"
                    :today="false"
                    hint="如未选择,查询当前月份下的所有数据"
                    dense
                  ></bit-date>
                </v-col>
                <v-col cols="12">
                  <bit-date
                    label="查询结束时间"
                    v-model="endTime"
                    :today="false"
                    hint="如未选择,查询当前月份下的所有数据"
                    dense
                  ></bit-date>
                </v-col>
              </v-row>
            </v-container>
          </v-card-text>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn color="error" text @click="dialog = false"> 取消 </v-btn>
            <v-btn color="success" text @click="sureFn"> 确定 </v-btn>
            <v-btn color="primary" text @click="returnIndex"> 返回首页 </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </div>
  </div>
</template>
<script>
import topHeader from './components/topHeader'
import digitalFlop from './components/digitalFlop'
import rankingBoard from './components/rankingBoard'
import roseChart from './components/roseChart'
import waterLevelChart from './components/waterLevelChart'
import scrollBoard from './components/scrollBoard'
import cards from './components/cards'
export default {
  data() {
    return {
      loading: true,
      topSelVal: '商品房业务统计',
      dialog: false,
      fullScreen: false,
      date: new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
        .toISOString()
        .substring(0, 7),
      menu: false,
      startTime: '',
      endTime: '',
      month: '',
      items: [
        {
          text: '商品房业务统计',
          value: '商品房业务统计',
        },
        {
          text: '存量房业务统计',
          value: '存量房业务统计',
        },
      ],
      item: '商品房业务统计',
    }
  },
  components: {
    topHeader,
    digitalFlop,
    rankingBoard,
    roseChart,
    waterLevelChart,
    scrollBoard,
    cards,
  },
  created() {
    this.$emit('newpage', true)
    let timer = setTimeout(() => {
      clearTimeout(timer)
      this.$confirm('为了更好的预览效果,请点击F11按键或点击右上角图标-开启全屏!', [
        {
          text: '知道了',
          onPress: () => {
            this.loading = false
          },
        },
      ])
    }, 3000)
  },
  watch: {
    dialog(naval, oval) {
      this.dialog = naval
    },
  },
  methods: {
    returnIndex(){
        this.dialog=false
        this.$router.push('/index')
    },
    sureFn(){
        this.dialog=false
        this.topSelVal=this.item
    },
    dialogFun(data) {
      this.dialog = data
    },
    swtichChange(e) {
      if (e && e == '开启全屏') {
        this.requestFullScreen()
      } else {
        this.exitFullscreen()
      }
    },
    requestFullScreen() {
      let de = document.documentElement
      if (de.requestFullscreen) {
        de.requestFullscreen()
      } else if (de.mozRequestFullScreen) {
        de.mozRequestFullScreen()
      } else if (de.webkitRequestFullScreen) {
        de.webkitRequestFullScreen()
      }
    },
    exitFullscreen() {
      let de = document
      if (de.exitFullscreen) {
        de.exitFullscreen()
      } else if (de.mozCancelFullScreen) {
        de.mozCancelFullScreen()
      } else if (de.webkitCancelFullScreen) {
        de.webkitCancelFullScreen()
      }
    },
  },
}
</script>
<style lang="scss" scoped>
* {
  margin: 0;
  padding: 0;
}
#data-view {
  width: 100%;
  height: 100%;
  background-color: #030409;
  color: #fff;
  #dv-full-screen-container {
    background-image: url('./img/bg.png');
    background-size: 100% 100%;
    box-shadow: 0 0 3px blue;
    display: flex;
    flex-direction: column;
    z-index: 99 !important;
  }

  .main-content {
    flex: 1;
    display: flex;
    flex-direction: column;
  }
  .block-left-right-content {
    flex: 1;
    display: flex;
    margin-top: 20px;
  }
  .block-top-bottom-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    padding-left: 20px;
  }

  .block-top-content {
    height: 40%;
    display: flex;
    flex-grow: 0;
    box-sizing: border-box;
    padding-bottom: 20px;
  }
}
</style>
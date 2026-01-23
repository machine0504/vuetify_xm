<template>
  <div ref='content' class='yewu-box'>
    <template>
      <div class="search-area" ref="searchRef">
        <div class="search-div">
          <div class="r">
            <template>
              <bit-input class="search-input" v-model="searchData.query" auto-grow placeholder="请输入..." clearable></bit-input>
            </template>
            <v-btn @click='searchDataFn' class="mb-1 ml-2 mt-1" color="primary">
              <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
              搜索
            </v-btn>
            <v-btn @click='()=>{dialog2 = true}' class="mb-1 ml-2 mt-1" color="primary" v-if="(ywxh==18656||ywxh==18658)&&versionType.indexOf('北海')!=-1">
              导出
            </v-btn>
          </div>
        </div>
      </div>

    </template>
    <!-- 业务处理 -->
    <bit-title :title="titletext+'('+ pageInfoIndex+'/'+pagetotel+')'">
      <template slot="btn">
        <v-btn depressed text color="primary" @click="searchFn">
          <v-icon size="18">mdi-refresh</v-icon>
          <span style="line-height: 20px;">刷新</span>
        </v-btn>
        <v-btn depressed text color="primary" @click="pullLoadingFn">
          <v-icon size="18">mdi-plus</v-icon>
          <span style="line-height: 20px;">更多</span>
        </v-btn>
      </template>
    </bit-title>
    <!-- 单选处理模式 -->
    <div v-if="(ywxh!=80050&&ywxh!=15762&&ywxh!=15763&&ywxh!=15764&&!showSelecte)||zt==1" ref='scroll' id='scrollbox' @scroll="debouncewatchsrcoll" class='table-div' v-pullLoading:[listLoad]="pullLoadingFn">
      <v-card :class='{isactive:index+1==pageInfoIndex}' class="mb-6 orange lighten-5" v-for="(item,index) in listcomputed" :key="index">
        <v-card-text class="py-0">
          <v-row>
            <v-col cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="业务编号" v-model="item.ywbh" disabled></bit-input>
            </v-col>
            <v-col cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="业务名称" v-model="item.sjywmc" disabled></bit-input>
            </v-col>

         

            <v-col v-if="zt == 1&&(!isChongQing)" cols="12" sm="12" md="6" lg="4">
              <bit-input v-if="item.zt === -1" auto-grow label="业务状态" v-model="sfzx" disabled></bit-input>
			  <bit-input v-else auto-grow label="业务状态" v-model="item.hdmc" disabled></bit-input>
            </v-col>

            <v-col cols="12" v-if="item.sjywmc=='单位管理'||item.sjywmc.indexOf('项目管理')>=0||item.sjywmc=='进度勘察'||item.sjywmc=='价格再会商'||item.sjywmc=='价格会商'||item.sjywmc=='预售方案'" sm="12" md="6" lg="4">
              <bit-input auto-grow label="企业名称" v-model="item.dwqch" disabled></bit-input>
            </v-col>
            <v-col v-if="item.sjywmc=='进度勘察'||item.sjywmc=='价格再会商'||item.sjywmc.indexOf('项目管理')>=0||item.sjywmc=='价格会商'||item.sjywmc=='预售方案'" cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="所属区域" v-model="item.ssxzqhmc" disabled></bit-input>
            </v-col>
            <v-col v-if="item.sjywmc=='进度勘察'||item.sjywmc.indexOf('项目管理')>=0||item.sjywmc=='价格会商'||item.sjywmc=='价格再会商'||item.sjywmc=='预售方案'" cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="项目名称" v-model="item.xmtgm" disabled></bit-input>
            </v-col>
            <v-col v-if="item.sjywmc=='进度勘察'||item.sjywmc.indexOf('项目管理')>=0||item.sjywmc=='价格会商'||item.sjywmc=='价格再会商'||item.sjywmc=='预售方案'" cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="规划楼栋号" v-model="item.zhuanghao" disabled></bit-input>
            </v-col>
            <v-col v-if="item.sjywmc=='进度勘察'" cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="申请勘察时间" v-model="item.kcsj" disabled></bit-input>
            </v-col>
            <v-col v-if="item.sjywmc=='价格会商'||item.sjywmc=='价格再会商'" cols="12" sm="12" md="6" lg="4">
              <bit-input v-model='item.wylx' auto-grow label="物业类型" disabled></bit-input>
            </v-col>
            <v-col v-if="item.sjywmc=='价格会商'||item.sjywmc=='价格再会商'" cols="12" sm="12" md="6" lg="4">
              <bit-input v-model='item.sbjg' auto-grow label="开盘均价" disabled></bit-input>
            </v-col>

            

            <v-col v-if="item.sjywmc!='单位管理'&&((item.llywmc.indexOf('预售许可') > -1)|| (item.llywmc.indexOf('监管协议') > -1) || (item.llywmc.indexOf('监管付款') > -1) || (item.llywmc.indexOf('监管节点核定') > -1)|| (item.llywmc.indexOf('预售方案') > -1))" cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="项目坐落" v-model="item.xmzl" disabled></bit-input>
            </v-col>

      

            <!-- <v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="权利人" v-model="item.qlr" disabled></bit-input>
						</v-col> -->
            <v-col v-if="isYSShowHtbh" cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="合同号" v-model="item.htbh" disabled></bit-input>
            </v-col>
            <v-col v-if="item.sjywmc.indexOf('商品房资金监管子账户冲正')>=0||item.sjywmc.indexOf('解除合同退款')>=0||item.sjywmc.indexOf('房源信息')>=0||item.sjywmc.indexOf('房源委托')>=0||item.sjywmc.indexOf('房源核验')>=0||item.sjywmc.indexOf('房源发布')>=0||item.sjywmc.indexOf('现房') >= 0||item.sjywmc.indexOf('期房') >= 0||item.sjywmc.indexOf('存量房资金监管') > -1 ||item.sjywmc.indexOf('更内容') > -1  || item.sjywmc.indexOf('合同注销') > -1 || item.sjywmc.indexOf('买卖注销') > -1 || item.sjywmc.indexOf('租赁') > -1" cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="房屋坐落" v-model="item.zlcount" disabled></bit-input>
            </v-col>
            <v-col v-if="item.llywmc.indexOf('存量房')<0&&((item.llywmc.indexOf('限制') > -1&&item.llywmc.indexOf('从业主体管理限制') ==-1&& item.llywmc.indexOf('从业主体管理解除限制') ==-1) || (item.sjywmc.indexOf('合同注销') > -1) || (item.sjywmc.indexOf('买卖注销') > -1))" cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="项目名称" v-model="item.xmmc" disabled></bit-input>
            </v-col>
            <v-col v-if="nozzl.indexOf(item.sjywmc)<0&&item.llywmc.indexOf('存量房')<0&&((item.sjywmc.indexOf('期房') < 0&&item.llywmc.indexOf('存量房资金监管') < 0&&item.llywmc.indexOf('限制') < 0&&item.llywmc.indexOf('从业主体管理限制') ==-1&& item.llywmc.indexOf('从业主体管理解除限制') ==-1) || (item.sjywmc.indexOf('合同注销') > -1) || (item.sjywmc.indexOf('买卖注销') > -1))" cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="幢坐落" v-model="item.zzzl" disabled></bit-input>
            </v-col>

            <!-- //这里添加存量房资金监管展示 -->
            <v-col v-if="isChongQing&&(item.sjywmc=='存量房资金监管')" cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="房屋坐落" v-model="item.zlcount" disabled></bit-input>
            </v-col>
            <v-col v-if="item.sjywmc.indexOf('不明款冲正')>=0" cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="冲正金额" v-model="item.xzhbqfs" disabled></bit-input>
            </v-col>
            <v-col v-if="isChongQing&&(item.sjywmc=='存量房资金监管')" cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="监管金额" v-model="item.jgje" disabled></bit-input>
            </v-col>
            <!-- <v-col v-if="isChongQing&&(item.sjywmc=='存量房资金监管')" cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="子账号余额" v-model="item.zzhye" disabled suffix="元"></bit-input>
            </v-col> -->
            <v-col v-if="isChongQing&&(item.sjywmc=='存量房资金监管')" cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="合同状态" v-model="item.htzt" disabled></bit-input>
            </v-col>

            <!-- //测绘成果备案新建展示 -->
            <v-col v-if="(item.sjywmc=='测绘成果备案新建')" cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="坐落" v-model="item.zzzl" disabled></bit-input>
            </v-col>

            <!-- 添加北海预售许可新建的展示 -->
            <v-col v-if="(item.sjywmc=='预售许可新建')&&versionType.indexOf('北海')>=0&&ywxh!=15782" cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="预售许可证号" v-model="item.jyywzmzshm" disabled></bit-input>
            </v-col>
            <v-col v-if="(item.sjywmc=='预售许可新建')&&versionType.indexOf('北海')>=0&&ywxh!=15782" cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="发证日期" v-model="item.qlqsrq2" disabled></bit-input>
            </v-col>

            <v-col v-if="(item.sjywmc=='期房按揭')&&versionType.indexOf('邢台')>=0" cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="抵押人" v-model="item.dyr" disabled></bit-input>
            </v-col>
            <v-col v-if="(item.sjywmc=='期房按揭')&&versionType.indexOf('邢台')>=0" cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="抵押权人" v-model="item.dyqr" disabled></bit-input>
            </v-col>

            <v-col v-if="item.llywmc.indexOf('资金监管节点核定') != -1" cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="项目监管账户余额" v-model="item.sumje" suffix="元" disabled></bit-input>
            </v-col>
            <v-col v-if="item.llywmc.indexOf('经纪机构备案') != -1" cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="经纪机构名称" v-model="item.dwqch"  disabled></bit-input>
            </v-col>
			<v-col v-if="item.llywmc.indexOf('房屋权属查询证明') != -1" cols="12" sm="12" md="6" lg="4">
			  <bit-input auto-grow label="查询机构名称" v-model="item.cjrdwmc"  disabled></bit-input>
			</v-col>
			<v-col v-if="item.llywmc.indexOf('房屋权属查询证明') != -1" cols="12" sm="12" md="6" lg="4">
			  <bit-input auto-grow label="操作者" v-model="item.cjrmc"  disabled></bit-input>
			</v-col>
			<v-col v-if="item.llywmc.indexOf('房屋权属查询证明') != -1" cols="12" sm="12" md="6" lg="4">
			  <bit-input auto-grow label="被查询人" v-model="item.grqch"  disabled></bit-input>
			</v-col>
          </v-row>
        </v-card-text>
        <v-card-actions class="d-flex justify-space-around">
          <!-- 反馈界面时，不显示审核菜单 -->
          <!-- 20221128 sg zyj先去掉18629业务序号的判断 -->
          <v-btn v-if="zt == 0&&(versionType.indexOf('济源')<0||ywxh!='18629')" color="primary" @click.stop="shenpi(item)">{{item.hdmc}}</v-btn>
          <!-- 显示进出账流水 -->
          <v-btn v-if="(ywxh==80094||ywxh==800210||ywxh==18656||ywxh==80050||ywxh==18658||ywxh==800211)" color="primary" @click.stop="liushuiinfo(item)">进出账流水</v-btn>
          <v-btn v-if="ywxh==800350&&zt==1" color="primary" @click="js_dialog(item)">解除限制</v-btn>
          <v-btn color="primary" @click="goDetailFn(item)">详细</v-btn>
          <!-- <v-btn color="primary" @click="goYwrz(item)">{{$CT.YWRZ}}</v-btn> -->
          <v-btn color="primary" @click="goYwrz(item)">进度</v-btn>
        </v-card-actions>
      </v-card>
    </div>
    <!-- 多选处理模式 -->
    <div v-else ref='scroll' id='scrollbox' class='table-div'>
      <v-data-table class="bit-table-2" ref="bitTable2Ref" :headers="headers" :items="listcomputed" hide-default-footer fixed-header disable-pagination show-select item-key="ywbh" :height="resultRefH-1" v-tablePullLoading:[listLoad]="pullLoadingFn" disable-filtering disable-sort v-model="selected">
        <template v-slot:item.btns="{ item}">
          <v-btn v-if="selected.length<=1" style='margin-left:5px;margin-top:5px' color="primary" @click.stop="shenpi(item)">{{item.hdmc}}</v-btn>
          <v-btn v-if="selected.length>1&&ywbhlist.indexOf(item.ywbh)>=0" style='margin-left:5px;margin-top:5px' color="primary" @click.stop="shenpi(item)"><span v-if="ywxh==80050">批量划款</span><span v-else>批量{{item.hdmc}}</span></v-btn>
          <!-- 显示进出账流水 -->
          <v-btn v-if="(ywxh==80094||ywxh==800210||ywxh==80050||ywxh==18658)" style='margin-left:5px;margin-top:5px;' color="primary" @click.stop="liushuiinfo(item)">进出账流水</v-btn>
          <v-btn color="primary" style='margin-left:5px;margin-top:5px' @click="goDetailFn(item)">详细</v-btn>
          <!-- <v-btn color="primary" @click="goYwrz(item)">{{$CT.YWRZ}}</v-btn> -->
          <v-btn color="primary" style='margin-left:5px;margin-top:5px' @click="goYwrz(item)">进度</v-btn>
        </template>

        <!-- 未获取到或匹配到数据 -->
        <template v-slot:no-data>
          <bit-empty tip=""></bit-empty>
        </template>
        <template v-slot:no-results>
          <bit-empty tip=""></bit-empty>
        </template>
      </v-data-table>
    </div>
    <v-bottom-navigation v-model="zt" @change="searchFn()" fixed color="blue lighten-1">
      <v-btn>
        <span>处理</span>
        <v-icon>mdi-clipboard-arrow-right</v-icon>
      </v-btn>
      <v-btn>
        <span>已办结业务</span>
        <v-icon>mdi-clipboard-check</v-icon>
      </v-btn>
    </v-bottom-navigation>
    <!-- 录入意见 -->
    <v-dialog v-model="dialog" max-width="90%">
      <v-card v-if="dialog">
        <v-card-title class="headline">
          {{click_item.bzmc}}
          <v-btn icon color="red" absolute :right="true" @click="dialog = !dialog">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-card-title>
        <v-card-text>
          <v-form ref="form" v-model="valid">
            <!-- <v-card-text v-if='ywxh==80050'>
              您选中的业务编号为<span style="margin-left:10px" v-for='item in selected' :key='item.ywbh'>{{item.ywbh}}</span>
            </v-card-text> -->
            <v-card-text v-if="ywxh==15782 || (ywxh==15932 && (versionType.indexOf('盐城') != -1 || versionType.indexOf('济源') != -1) )">
			  <text-area-auto-complete :rules="validateRules.NOEmpty" label="请输入预售/现售许可证号:" v-model="ysxkzh" />
			</v-card-text>
			<v-card-text v-if="ywxh==15782 || (ywxh==15932 && (versionType.indexOf('盐城') != -1 || versionType.indexOf('济源') != -1) )">
			  <text-area-auto-complete label="请输入预售/现售证备注项" v-model="ysxkzbz" />
			</v-card-text>
			<v-card-text v-if="ywxh==15944">
			  <text-area-auto-complete label="请输首登证号:" v-model="ysxkzh" />
			</v-card-text>
            <v-card-text>
              <text-area-auto-complete :rules="validateRules.NOEmpty" label="请输入意见内容" v-model="yjnr" :history.sync="yjnrList" />
            </v-card-text>
            <v-card-text v-if="versionType.indexOf('邢台') != -1 && ywxh==15782">
              <span style="color: forestgreen;">
                <p> 根据《邢台市人民政府关于下放调整部分市级行政职权的决定》（邢政发【2016】1号）、《邢台市人民政府办公室关于做好下放调整市级行政职权有关事宜的通知》（邢政办字【2016】4号）文件规定，按照邢台市住房保障和房产管理局委托，自预售许可证发放之日起，商品房预售资金监管工作已纳入我局管理。</p>
                <v-row justify="center" align="center">
                  <v-checkbox v-model="checkbox" :rules="[v => !!v || '请勾选已阅读该预售规定']" required color="red">
                    <template v-slot:label>
                      <div @click.stop>
                        以上内容已经我局确认
                      </div>
                    </template>
                  </v-checkbox>
                </v-row>
              </span>
            </v-card-text>
            <v-card-text v-if="versionType.indexOf('北海') != -1 && ywxh==15782">
              <bit-date auto-grow date :today="true" label="发证日期" v-model="fzrq" :rules="validateRules.NOEmpty"></bit-date>
            </v-card-text>
          </v-form>
        </v-card-text>
        <v-card-actions>
          <!-- v-if="ywxh!=21418&&ywxh!=80039" -->
          <v-spacer></v-spacer>
          <v-btn class='huituianniu' color="#f54743" rounded @click="huitui(click_item)">
            回退
          </v-btn>
          <v-btn v-if="!ShowTiJiao" rounded class='tijiaoanniu' @click='qianZiQianZhang(click_item)' style='margin-left:30px'>
            签字/签章
          </v-btn>
          <v-btn class='tijiaoanniu' style='margin-left:30px' :disabled='!ShowTiJiao' rounded @click="tijiao(click_item)">
            提交
          </v-btn>

        </v-card-actions>
      </v-card>
    </v-dialog>
    <v-dialog v-model="dialog1" max-width="90%">
      <v-card v-if="dialog1">
        <v-card-title class="headline">
          填写原因
          <v-btn icon color="red" absolute :right="true" @click="dialog1 = !dialog1">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-card-title>
        <v-card-text>
          <v-form ref="form" v-model="valid">
            <text-area-auto-complete :rules="validateRules.NOEmpty" label="请填写解除限制原因" v-model="js_yijian" />
          </v-form>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="red lighten-4" @click="dialog1 = false" rounded>取消</v-btn>
          <v-btn color="blue lighten-4" rounded @click="js_limit_fn">
            确认
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <!-- 2022-12-12 北海审批单报表导出 -->
    <v-dialog v-model="dialog2" max-width="90%">
      <v-card v-if="dialog2">
        <v-card-title class="headline">
          导出审批单
          <v-btn icon color="red" absolute :right="true" @click="()=>{  obj_daochu={
            yh: '',
            startDate: '',
            endDate: '',
            timeHM: [],
            time: '',
            fwzl: '',
            zmf: '',
            msf: '',
            ywbh: ''
          },dialog2 = !dialog2}">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-card-title>
        <v-card-text>
          <v-form ref="form" v-model="valid">
            <bit-select noDefault label="监管银行" v-model="obj_daochu.yh" :items="yhList" item-text="dickey" item-value="dickey" clearable></bit-select>
            <bit-date label="开始日期" :today="false" v-model="obj_daochu.startDate" style="margin-top:10px;"></bit-date>
            <bit-date label="结束日期" :today="false" v-model="obj_daochu.endDate" style="margin-top:10px;"></bit-date>
            <bit-time-range v-model="obj_daochu.timeHM" style="margin-top:10px;"></bit-time-range>
            <bit-input label="坐落" v-model="obj_daochu.fwzl"></bit-input>
            <bit-input label="出卖方" v-model="obj_daochu.zmf"></bit-input>
            <bit-input label="买受方" v-model="obj_daochu.msf"></bit-input>
            <bit-input label="托管协议编号" v-model="obj_daochu.ywbh"></bit-input>
          </v-form>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="red lighten-4" @click="()=>{obj_daochu={
            yh: '',
            startDate: '',
            endDate: '',
            timeHM: [],
            time: '',
            fwzl: '',
            zmf: '',
            msf: '',
            ywbh: ''
          },dialog2 = false}" rounded>取消</v-btn>
          <v-btn color="blue lighten-4" rounded @click="output">
            导出
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <!-- 特殊提交方式 -->
    <submit :dialog='showsubmitbox' :ywbh='submitywbh' @newInfo='searchFn' @cancel='showsubmitbox=false'></submit>
    <submitjd :dialog='showsubmitJD' :ywbh='submitywbh' @newInfo='searchFn' @cancel='showsubmitJD=false'></submitjd>
    <yushoufangan :dialog='showyushoufangan' :ywbh='submitywbh' @newInfo='searchFn' @cancel='showyushoufangan=false'></yushoufangan>
    <submitjghsgd :dialog='showsubmitjghsgd' :qianzhangArray='qianzhangkeywordArr' :ywbh='submitywbh' @newInfo='searchFn' @cancel='showsubmitjghsgd=false'></submitjghsgd>
    <fuhe :dialog='showsubmitfuhe' :ywbh='submitywbh' @newInfo='searchFn' @cancel='showsubmitfuhe=false'></fuhe>
    <tk_submit :dialog='showsubmittk' :ywbh='submitywbh' @newInfo='searchFn' @cancel='showsubmittk=false'></tk_submit>
    <submitclf_cs :dialog='showsubmitbhzjjg' :ywbh='submitywbh' @newInfo='searchFn' @cancel='showsubmitbhzjjg=false'></submitclf_cs>
    <jjjg_submit :dialog='showsubmitjjjg' :ywbh='submitywbh' @newInfo='searchFn' @cancel='showsubmitjjjg=false'></jjjg_submit>
    <xsxksp :dialog='showsubmitxsxksp' :ywbh='submitywbh' @newInfo='searchFn' @cancel='showsubmitxsxksp=false'></xsxksp>
    <!-- 特殊的按钮弹窗 -->
    <jinchuzhang :dialog='liushuidio' :jyzjls='jyzjlsarr' @cancel="liushuidio=false"></jinchuzhang>
  </div>
</template>

<script>
import validateRules from '@/common/validate-rules'

import TextAreaAutoComplete from '@/components/history/TextAreaAutoComplete'
import submit from './submit.vue'
import submitjd from './submitjd.vue'
import submitclf_cs from './submitclf_cs.vue'
import yushoufangan from './yushoufangan.vue'
import submitjghsgd from './submitjghsgd.vue'
import qianziqianzhang from './qianzhang.js'
import jinchuzhang from './jinchuzhang.vue'
import fuhe from './fuhe.vue'
import xsxksp from './xsxksp.vue'
import tk_submit from './tk_submit.vue'
import jjjg_submit from './jjjg_submit.vue'
import { http_no_response } from '@/common/http'

export default {
  name: 'yewuliucheng',
  components: {
    TextAreaAutoComplete,
    submit,
    submitjd,
    submitclf_cs,
    yushoufangan,
    submitjghsgd,
    jinchuzhang,
    fuhe,
    tk_submit,
    xsxksp,
    jjjg_submit
  },
  computed: {
    listcomputed: function () {
      this.yewuItems.forEach(item => {
        item.zhuanghao = '';
        try {
          item.zhuanghao = item.ldhTmp.toString()
          if (item.sbjg === "" || item.sbjg == null) {
            item.sbjg = 0
          }
          else {
            item.sbjg = parseInt(item.sbjg)
          }

		  //房屋坐落多套增加等XX套
		  if(item.zl && item.hcount && item.hcount>1){
			  if(item.zl !="" || item.zl != null){
          item.zlcount = item.zl+'等'+item.hcount+'套' 
			  }
		  }else{
        item.zlcount = item.zl
      }
		  
          if (item.qlqsrq) {
            item.qlqsrq2 = this.$bit.bitDateFormat(item.qlqsrq)
            item.qlqsrq2 = item.qlqsrq2.substring(0, 10)
          }
          if(item.jzhwzht){
            this.jzwzt.forEach(ob=>{
              if(ob.dickey==item.jzhwzht){
                item.jzhwzhtt = ob.dicvalue
              }
            })
          }

        } catch (e) {

        }

      })
      return this.yewuItems
    }
  },
  watch: {
    selected: function () {
      console.log('1')
      this.ywbhlist = []
      this.selected.forEach(item => {
        this.ywbhlist.push(item.ywbh)
      })
    },
  },
  activated() {
    if (this.zt == 0) {
      this.searchFn()
    } else {
      let el = document.getElementById('scrollbox')
      el.scrollTo(0, this.scrollTop)
    }
  },
  data: () => ({
    versionType: window.baseConfig.versionType,
    lb: window.baseConfig.lb,

    ywbh: "",
    zt: 0,

    yewuItems: [],
    searchData: {},
    dialog: false,
    click_item: {}, //选中某行进行处理
    yjnr: "", //意见内容
    ywdy:{},

    yjnrList: [],
    valid: false,
    validateRules: {
      ...validateRules
    },
    grInfo: {},
    isShowHtbh: false,
    isYSShowHtbh: false,
    isXmmcShow: false,

    shifouguidang: false,
    pageInfo: {
      currPageNo: 1,
      pageSize: 20,
    },

    titletext: '业务处理',
	sfzx:'已注销',
    listLoad: false,
    nozzl:['商品房资金监管子账户冲正','房源发布','房源信息','房源委托','解除合同退款','经纪机构备案新建','经纪机构备案变更','经纪机构备案注销','房屋权属查询证明'],

    //特殊提交判断符
    showsubmitbox: false,
    showsubmitJD: false,
    showyushoufangan: false,
    showsubmitjghsgd: false,
    showsubmitfuhe: false,
    showsubmittk: false,
    showsubmitxsxksp:false,
    showsubmitjjjg:false,
    showsubmitbhzjjg:false,

    submitywbh: "",
    checkbox: false,
    ysxkzh: "",
    ysxkzbz: '',
    fzrq: "",
    //重庆签字签章配置数据
    qianzhangkeywordArr: [

      //价格会商
      {
        ywxh: 21418,
        addParentFileNum: ['5679'],
        keyWord: '5679_重庆市中心城区商品住房销售价格自律会商确认表,5679_时间盖章'
      },
      //进度查勘
      {
        ywxh: 21518,
        addParentFileNum: ['5643'],
        keyWord: '5643_现场勘察人02'
      },
      {
        ywxh: 21519,
        addParentFileNum: ['5643'],
        keyWord: '5643_勘察记录表单位盖章'
      },
      //预售方案
      {
        ywxh: 21132,
        addParentFileNum: ['5688'],
        keyWord: '5688_审查人,5688_审查人意见,5688_审查人日期'
      },
      {
        ywxh: 21133,
        addParentFileNum: ['5688'],
        keyWord: '5688_审核人,5688_审核人意见,5688_审核人日期'
      },
      {
        ywxh: 21134,
        addParentFileNum: ['5688', '5638'],
        keyWord: '5688_批准人,5638_预售方案监管部门盖章,5688_批准人意见,5688_批准人日期'
      },
      {
        ywxh: 80039,
        addParentFileNum: ['5714'],
        keyWord: '5714_重庆市中心城区商品住房销售价格自律会商确认表,5714_时间盖章'
      },
    ],

    //进度流程
    jindu: [
      { name: '项目管理', ywxh: 21316, jindu: '一审' },
      { name: '项目管理|幢新建', ywxh: 41137, jindu: '一审' },
      { name: '项目管理|宗地新建', ywxh: 31164, jindu: '一审' },
      { name: '进度勘察', ywxh: 21516, jindu: '受理' },
      { name: '进度勘察', ywxh: 21517, jindu: '现场签字确认1' },
      { name: '进度勘察', ywxh: 21518, jindu: '现场签字确认2' },
      { name: '进度勘察', ywxh: 21519, jindu: '归档' },
      { name: '价格会商', ywxh: 21416, jindu: '一审' },
      { name: '价格会商', ywxh: 21417, jindu: '二审' },
      { name: '价格会商', ywxh: 21418, jindu: '归档' },
      { name: '预售方案', ywxh: 21132, jindu: '一审' },
      { name: '预售方案', ywxh: 21133, jindu: '二审' },
      { name: '预售方案', ywxh: 21134, jindu: '归档' },
    ],

    isChongQing: window.baseConfig.versionType.indexOf('重庆') != -1,

    ShowTiJiao: true,

    showLIstMore: false,

    pagetotel: 0,
    pageInfoIndex: 0,
    dataHeight: [],


    liushuidio: false,
    jyzjlsarr: [],

    timeout: null,
    dialog1: false,
    js_yijian: '',
    js_ywbh: '',

    //多选审核修改
    headers: [],
    resultRefH: 0,
    selected: [],
    ywbhlist: [],

    scrollTop: 0,
    link: `${window.baseConfig.baseUrl.replace("ii/#", "ii-ui")}/export/downloadTableFile?parameter=`,
    yhList: [
      { dickey: '建设银行' }, { dickey: '大丰农商行' }, { dickey: '江苏银行' }, { dickey: '中国银行' }, { dickey: '交通银行' }, { dickey: '光大银行' }, { dickey: '上海银行' }, { dickey: '苏州银行' }, { dickey: '长江银行' }, { dickey: '射阳农商行' }, { dickey: '盐城农商行' }, { dickey: '浦发银行' }, { dickey: '滨海农商行' }, { dickey: '民生银行' }
    ],
    obj_daochu: {
      yh: '',
      startDate: '',
      endDate: '',
      timeHM: [],
      time: '',
      fwzl: '',
      zmf: '',
      msf: '',
      ywbh: ''
    },
    dialog2: false,
    jzwzt:[],

    //多选控制
    showSelecte:false,
  }),
   created() {
    this.grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
    this.ywxh = this.$route.query.ywxh;
  },
  async mounted() {
    this.searchData = this.$getSearch('yewuliucheng')
    this.ywdy = await this.$api.getYwdy({ ywmcxh: this.ywxh })
    if(this.versionType.indexOf('济源')>=0&&(this.ywdy.hddy.sjywmc == '期房买卖'||this.ywdy.hddy.sjywmc == '期房买卖抵'||this.ywdy.hddy.sjywmc == '现房买卖'||this.ywdy.hddy.sjywmc == '现房买卖抵')){
      this.showSelecte = true
    }
    if(this.versionType.indexOf('邢台')>=0 && this.ywdy.hddy.llywmc != '预售许可新建' && this.ywdy.hddy.llywmc != '现售许可新建' ){
	  this.showSelecte = true
	}
	if(this.versionType.indexOf('盐城')>=0 && (this.ywdy.hddy.llywmc.indexOf('商品期房转移') != -1 || this.ywdy.hddy.llywmc.indexOf('商品现房转移') != -1) ){
		this.isYSShowHtbh = true
	}
    this.searchFn()
    this.jzwzt = JSON.parse(localStorage.getItem("tempSelectList")).jzwzt
  },

  watch: {
    'obj_daochu.startDate'() {
      this.updateExportTime();
    },
    'obj_daochu.endDate'() {
      this.updateExportTime();
    },
    'obj_daochu.timeHM'() {
      this.updateExportTime();
    }
  },
  methods: {
    updateExportTime() {
      const startDate = this.obj_daochu.startDate;
      const endDate = this.obj_daochu.endDate;
      const timeHM = this.obj_daochu.timeHM || [];
      const startHM = timeHM[0] || '00:00';
      const endHM = timeHM[1] || '00:00';
      if (startDate && endDate) {
        this.obj_daochu.time = [
          `${startDate} ${startHM}:00`,
          `${endDate} ${endHM}:00`
        ];
      } else {
        this.obj_daochu.time = '';
      }
    },
    //解除限制
    js_dialog(item) {
      this.dialog1 = true;
      this.js_ywbh = item.ywbh
    },
    js_limit_fn() {
      this.$http.post(`/limit/start/secureGrDw`,{
        ywbh:this.js_ywbh,
        optUserId:JSON.parse(localStorage.getItem('_userinfo')).grxh,
        ywxh:'800390'
      })
        .then((res) => {
          this.dialog1=false
          console.log(res)
          if(res){
            this.$api.submitData({ hdxh: '800390', ywbh: res, yijian: this.js_yijian }).then(res1=>{
              //刷新es
              this.$http.post('/bms/search/exsitYwbhsListToEs',{
                ywbhs:[res]
              }).then(res2=>{
                this.$confirm('提交成功!',[{
                  text:'知道了',
                  onPress:()=>{
                    this.$router.push('/index')
                  }
                }])
              })
            })
          }
      })
    },
    async liushuiinfo(item) {
      this.$loading.show();
      let cxywbh = ''
      cxywbh = item.ywbh
      if (item.sjywmc.indexOf('存量房资金监管注销') >= 0) {
        let zjjg = await this.$api.queryDetailData({ ywbh: cxywbh })
        cxywbh = zjjg.ssywbh
      }
      this.$http.post('/pay/queryJyzjls', { bitload: false, ywbh: cxywbh }).then(async res => {
        this.$loading.hide();
        if (res && res.ls && res.ls.length > 0) {
          this.jyzjlsarr = res.ls;
          this.liushuidio = true;
        } else {
          this.$message.warning('未查到进出账流水信息!')
        }
      })
    },
    debouncewatchsrcoll() {
      if (this.timeout) {
        clearTimeout(this.timeout)
      }
      this.timeout = setTimeout(() => {
        this.watchsrcoll()
      }, 50)
    },
    //滚动时的方法监听
    watchsrcoll() {
      let odivArr = document.querySelectorAll('.lighten-5')
      if (odivArr.length != this.dataHeight.length) {
        this.dataHeight = []
        let showheight = 0
        odivArr.forEach(div => {
          showheight = div.offsetHeight + 24 + showheight
          this.dataHeight.push(showheight)
        })
      }
      for (let i = 0; i < this.dataHeight.length; i++) {
        if (this.$refs.scroll.scrollTop + 100 < this.dataHeight[i]) {
          this.pageInfoIndex = i + 1
          break
        }
      }

    },
    //搜索时点击的方法
    searchDataFn() {
      this.$refs.scroll.scrollTop
      this.$loading.show()
      this.pageInfo = {
        currPageNo: 1,
        pageSize: 20,

      }
      this.$setSearch('yewuliucheng', this.searchData)
      let search = {...this.pageInfo, query: this.searchData.query, hddyxh: this.ywxh, zt: this.zt, xtmc: "交易",}
      if(this.versionType.indexOf('邢台')){
        search.dyqr = true
      }
      // if(this.ywdy.hddy.sjywmc.indexOf('解除合同退款')>=0&&this.grInfo.dwinfo.dwlb=='银行'){
      //   search.jgyhqc = this.grInfo.dwinfo.dwqch
      // }
      let str = '/bms/search/pageSearch'
        // if(this.versionType.indexOf('盐城')>=0&&this.ywdy.hddy.sjywmc.indexOf('商品房资金监管付款')<0){
        //   str = '/bms/search/pageSearchNew'
        // }
      this.$http.post(str, { ... search}).then(res => {
        this.$loading.hide()
        this.c = []
        this.selected = []
        this.yewuItems = res.rows
        this.$refs.scroll.scrollTop = 0
        this.pagetotel = res.total
        if (res.rows.length > 0) {
          this.pageInfoIndex = 1
        }
        this.watchzzl()

      })
    },
    //滚动时列表查询
    pullLoadingFn() {
      if (this.showLIstMore) {
        this.$message.error('已无更多数据')
        return false
      }
      this.$loading.show()
      if (!this.listLoad) {
        this.listLoad = true
        this.pageInfo.currPageNo = this.pageInfo.currPageNo + 1
        let search = {...this.pageInfo, query: this.searchData.query, hddyxh: this.ywxh, zt: this.zt, xtmc: "交易",}
        if(this.versionType.indexOf('邢台')){
          search.dyqr = true
        }
        // if(this.ywdy.hddy.sjywmc.indexOf('解除合同退款')>=0&&this.grInfo.dwinfo.dwlb=='银行'){
        //   search.jgyhqc = this.grInfo.dwinfo.dwqch
        // }
        let str = '/bms/search/pageSearch'
        // if(this.versionType.indexOf('盐城')>=0&&this.ywdy.hddy.sjywmc.indexOf('商品房资金监管付款')<0){
        //   str = '/bms/search/pageSearchNew'
        // }
        this.$http.post(str, {  ...search}).then(res => {
          this.$loading.hide()
          this.listLoad = false
          this.pagetotel = res.total
          if (this.pageInfo.currPageNo == 1) {
            this.yewuItems = res.rows
          } else {
            this.yewuItems = [...this.yewuItems, ...res.rows]
          }
          if (res.rows.length < 1) {
            this.showLIstMore = true
          }
          this.watchzzl()
          if(this.yewuItems.length&&this.yewuItems.length<20&&this.pageInfo.currPageNo<4){
            this.pullLoadingFn()
          }
        })
      }
    },

    //初始化
    async searchFn() {
      try {
         this.pageInfoIndex = 0
        let content = this.$refs.content.offsetHeight
        this.$refs.scroll.style.height = `${content - 125}px`
        this.resultRefH = this.$refs.scroll.offsetHeight
      } catch (e) {

      }
 
      if (this.ywxh == '80050') {
        this.headers = [
          { text: '业务名称 ', align: 'center', value: 'sjywmc' },
          { text: '业务编号', align: 'center', value: 'ywbh' },
          { text: '房屋坐落', align: 'center', value: 'zlcount' },
          { text: '操作', align: 'center nowrap', value: 'btns', width: '255px' }
        ]
      }else if (this.ywxh == '11275' || this.ywxh == '11285' || this.ywxh == '11310') {
        this.headers = [
          { text: '业务名称 ', align: 'center', value: 'sjywmc' },
          { text: '业务编号', align: 'center', value: 'ywbh' },
		  { text: '合同编号', align: 'center', value: 'htbh' },
          { text: '房屋坐落', align: 'center', value: 'zlcount' },
          { text: '操作', align: 'center nowrap', value: 'btns', width: '255px' }
        ]
      }else{
        this.headers = [
          { text: '业务名称 ', align: 'center', value: 'sjywmc' },
          { text: '业务编号', align: 'center', value: 'ywbh' },
          { text: '建筑物状态', align: 'center', value: 'jzhwzhtt' },
          { text: '房屋坐落', align: 'center', value: 'zlcount' },
          { text: '操作', align: 'center nowrap', value: 'btns', width: '255px' }
        ]
      }
      this.$loading.show()
      this.showLIstMore = false
      this.pageInfo = {
        currPageNo: 1,
        pageSize: 20,
      }
      // this.searchData = ''
      let esobj = {
        currPageNo: 1,
        pageSize: 20,
        hddyxh: this.ywxh,
        zt: this.zt,
        xtmc: "交易",
        query: '',
      }
      // if(this.ywdy.hddy.sjywmc.indexOf('解除合同退款')>=0&&this.grInfo.dwinfo.dwlb=='银行'){
      //   esobj.jgyhqc = this.grInfo.dwinfo.dwqch
      // }
      if(this.versionType.indexOf('邢台')>=0){
        esobj.dyqr = true
      }
      let str = '/bms/search/pageSearch'
        if(this.versionType.indexOf('盐城')>=0&&(this.ywdy.hddy.sjywmc.indexOf('期房买卖')>=0||this.ywdy.hddy.sjywmc.indexOf('现房买卖注销')>=0)){
          str = '/bms/search/pageSearchNew'
        }
      this.$http.post(str, esobj).then(res => {
        this.$loading.hide()
        this.yewuItems = []
        this.selected = []
        this.yewuItems = res.rows
        this.$refs.scroll.scrollTop = 0
        this.pagetotel = res.total
        if (res.rows.length > 0) {
          this.pageInfoIndex = 1
        }
        //奎屯演示添加
        if(this.ywxh=='80161'){
          this.yewuItems.push({ywbh:'2023082800001',sjywmc:'维修资金使用',llywmc:'维修资金使用',zzl:'测试坐落',hdmc:'审核'})
        }
        this.watchzzl()
        if(this.yewuItems.length&&this.yewuItems.length<20){
          this.pullLoadingFn()
        }
      })
    },
    //预售许可提交
	async submitYsxk(item) {
	  if (this.$refs.form.validate()) {
		let ysz = this.ysxkzh;
		let re = new RegExp("^[ ]+$");
		if (re.test(ysz)) {
		  this.$message.error('请填写预售/现售许可证号！')
		} else {
			if (item.llywmc == '现售许可新建' && this.versionType.indexOf('北海') != -1) {
				let sendData = {};
				sendData.ywxh = this.ywxh;
				sendData.ywbh = item.ywbh;
				sendData.fwxx = [];
				this.$http.post("/v2/business/validate/checkFwlzzt", sendData).then(res => {//校验房屋状态
					if(res && res.indexOf('请确认是否继续提交业务') != -1){
						  this.$confirm(res, [
							  {
								text: '取消'
							  },
							  {
								text: '确认',
								onPress: async () => {
									this.$loading.show()
									this.$api.submitData({ hdxh: this.ywxh, bz: this.ysxkzbz, jyywzmzshm: this.ysxkzh, ywbh: item.ywbh, yijian: this.yjnr }).then(res => {
									  this.$loading.show()
									  this.dialog = false
									  //这里等待0.5秒  让后台流程代码走完再刷新列表
									  setTimeout(() => {
										this.searchFn()
									  }, 500);
									  this.$message.success('审核成功')
									})
								}
							  }
						  ])
					}else{
						this.$loading.show()
						this.$api.submitData({ hdxh: this.ywxh, bz: this.ysxkzbz, jyywzmzshm: this.ysxkzh, ywbh: item.ywbh, yijian: this.yjnr }).then(res => {
						  this.$loading.show()
						  this.dialog = false
						  //这里等待0.5秒  让后台流程代码走完再刷新列表
						  setTimeout(() => {
							this.searchFn()
						  }, 500);
						  this.$message.success('审核成功')
						})
					}
				}).catch(async err => {
				  console.log("err",err);
				  await this.$loading.hide();
				});
			}else{
				this.$loading.show()
				this.$api.submitData({ hdxh: this.ywxh, bz: this.ysxkzbz, jyywzmzshm: this.ysxkzh, ywbh: item.ywbh, yijian: this.yjnr }).then(res => {
				  this.$loading.show()
				  this.dialog = false
				  //这里等待0.5秒  让后台流程代码走完再刷新列表
				  setTimeout(() => {
					this.searchFn()
				  }, 500);
				  this.$message.success('审核成功')
				})
			}
		}
	  } else {
		this.$message.error('意见内容和预售/现售许可证号不能为空')
	  }
	},
    //提交  
    async tijiao(item) {
      //添加特殊提交步骤
      if ((this.ywxh == '80050'||this.ywxh == '15762'||this.ywxh == '15763'||this.ywxh == '15764'||this.showSelecte) && this.selected.length > 1) {
        if (this.yjnr == '' || this.yjnr == null) {
          this.$message.error('意见内容不能为空')
          return false
        }
        let ywbh = []
        this.selected.forEach(item => {
          ywbh.push({ ywbh: item.ywbh, hdxh: this.ywxh, yijian: this.yjnr })
        })
        this.$http.post('/v2/business/batch/submit', { submitRequests: ywbh }).then(res => {
          this.$loading.show()
          this.dialog = false
          //这里等待0.5秒  让后台流程代码走完再刷新列表
          setTimeout(() => {
            this.$loading.show()
            this.searchFn();
            //this.getHtFn(item);
            this.ywPdfPushTrigger(item);
          }, 500);
          this.$message.success('审核成功')
        })
        return false
      }
      //这里加一个预售许可受理步骤的特殊提交
      if (this.ywxh == 15782 || this.ywxh == '15782' || this.ywxh == 15932 || this.ywxh == 15944) {
        if (this.versionType.indexOf('邢台') != -1) {
			if(this.ywxh == 15782){//预售许可
				if (this.checkbox) {
				  this.submitYsxk(item);
				} else {
				  this.$message.error("请先阅读预售规定并勾选!");
				}
			}else if(this.ywxh == 15932){//现售许可
				this.submitYsxk(item);
			}
        } else if (this.versionType.indexOf('北海') != -1) {
			if(this.ywxh == 15782){//预售许可
				this.$http.post("/saveYsxkzh", { ywbh: item.ywbh, qlqsrq: this.fzrq }).then(async res => {
				  //预售业务提交到初审时候，数据库无法查到刚填入的值，这里主动写入es
				  await this.$http.post('/bms/search/updateZjjgJyywzmzshm', { ywbh: item.ywbh, jyywzmzshm: this.ysxkzh, qlqsrq: this.fzrq }, { bitload: false })
				  await this.submitYsxk(item);
				}).catch(async error => {
				  await this.$loading.hide();
				});
			}else if(this.ywxh == 15932){//现售许可
				await this.submitYsxk(item);
			}
        } else {
          this.submitYsxk(item);
        }
        //重庆需要签字签章的页面
      } else if (this.ywxh == '21518' || this.ywxh == '21519' || this.ywxh == '21133' || this.ywxh == '21134') {
        if (this.yjnr == '' || this.yjnr == null) {
          this.$message.error('意见内容不能为空')
        } else {
          this.$loading.show()
          await this.$http.post('/jgdzqz/tldzqzxz', { ywbh: item.ywbh }, { bitload: false })
          await this.$http.post('/jgdzqz/update/data', { ywbh: item.ywbh })
          this.$loading.show()
          this.$api.submitData({ hdxh: this.ywxh, ywbh: item.ywbh, yijian: this.yjnr }).then(res => {
            this.$loading.show()
            this.dialog = false
            //这里等待0.5秒  让后台流程代码走完再刷新列表
            setTimeout(() => {
              this.searchFn()
            }, 500);
            this.$message.success('审核成功')
          })

        }
      } else if (this.ywxh == '83007' && (this.versionType.indexOf('邢台') != -1 || this.versionType.indexOf('济源') != -1)) {//邢台济源房屋权属查询
		  if (this.yjnr != '' && this.yjnr != null) {
		    this.$loading.show()
			let zlbzBoolean = await this.validateXtfwqszmCando(item.ywbh);
			if(zlbzBoolean=="YES"){
				this.$api.submitData({ hdxh: this.ywxh, ywbh: item.ywbh, yijian: this.yjnr }).then(res => {
				  this.$loading.show()
				  this.dialog = false
				  //这里等待0.5秒  让后台流程代码走完再刷新列表
				  setTimeout(() => {
				    this.searchFn();
				  }, 500);
				  this.$message.success('审核成功')
				})
			}else{
				console.log(zlbzBoolean);
			}
		  } else {
		    this.$message.error('意见内容不能为空')
		  }
		  
	    } else if (item.llywmc == '现售许可新建' && this.versionType.indexOf('北海') != -1) {//现售许可新建增加房屋校验
		  if (this.yjnr != '' && this.yjnr != null) {
				let sendData = {};
				sendData.ywxh = this.ywxh;
				sendData.ywbh = item.ywbh;
				sendData.fwxx = [];
				this.$http.post("/v2/business/validate/checkFwlzzt", sendData).then(res => {//校验房屋状态
					if(res && res.indexOf('请确认是否继续提交业务') != -1){
						  this.$confirm(res, [
							  {
								text: '取消'
							  },
							  {
								text: '确认',
								onPress: async () => {
									this.$loading.show()
									this.$api.submitData({ hdxh: this.ywxh, ywbh: item.ywbh, yijian: this.yjnr }).then(res => {
									  this.$loading.show()
									  this.dialog = false
									  //这里等待0.5秒  让后台流程代码走完再刷新列表
									  setTimeout(() => {
									    this.searchFn();
									  }, 500);
									  this.$message.success('审核成功')
									})
								}
							  }
						  ])
					}else{
						this.$loading.show()
						this.$api.submitData({ hdxh: this.ywxh, ywbh: item.ywbh, yijian: this.yjnr }).then(res => {
						  this.$loading.show()
						  this.dialog = false
						  //这里等待0.5秒  让后台流程代码走完再刷新列表
						  setTimeout(() => {
						    this.searchFn();
						  }, 500);
						  this.$message.success('审核成功')
						})
					}
				}).catch(async err => {
				  console.log("err",err);
				  await this.$loading.hide();
				});
		  } else {
		    this.$message.error('意见内容不能为空')
		  }
	    }else if ((this.ywxh == '820470' || this.ywxh == '820490')  && this.versionType.indexOf('北海') != -1) {
			if (this.yjnr == '' || this.yjnr == null) {
			  this.$message.error('意见内容不能为空')
			} else {
			  this.$loading.show()
			  await this.$http.post('/v1/business/testSaveNsjg',{ywbh:item.ywbh})
			  this.$loading.show()
			  this.$api.submitData({ hdxh: this.ywxh, ywbh: item.ywbh, yijian: this.yjnr }).then(res => {
			    this.$loading.show()
			    this.dialog = false
			    //这里等待0.5秒  让后台流程代码走完再刷新列表
			    setTimeout(() => {
			      this.searchFn()
			    }, 500);
			    this.$message.success('审核成功')
			  })
			
			}
		}else {//普通的提交页面
        if(item.sjywmc.indexOf('期转现新建')>=0||(this.versionType.indexOf('北海')>=0&&item.sjywmc.indexOf('现售备案新建')>=0)){
          await this.validateQzx(item.ywbh)
        }
        if (this.yjnr != '' && this.yjnr != null) {
          this.$loading.show()
          this.$api.submitData({ hdxh: this.ywxh, ywbh: item.ywbh, yijian: this.yjnr }).then(res => {
            this.$loading.show()
            this.dialog = false
            //这里等待0.5秒  让后台流程代码走完再刷新列表
            setTimeout(() => {
              this.searchFn();
              //this.getHtFn(item);
              this.ywPdfPushTrigger(item);
            }, 500);
            this.$message.success('审核成功')
          })
        } else {
          this.$message.error('意见内容不能为空')
        }
      }


    },
    //根据ywbh调用输出
    async getHtFn(item) {
      if (this.versionType.indexOf('邢台') != -1) {
        if (item.llywmc == '房屋权属查询证明' && item.hdmc == '办结') {
          await this.$api.queryhtpage({ ywbh: item.ywbh }).then(async res => {
            console.log("调用输出");
          }).catch(async err => {
            await this.$loading.hide();
          });
        }
      }
    },
    validateQzx(ywbh){
      return new Promise(reslove=>{
        this.$http.post('/v2/business/listNoMatchHouse',{ywbh:ywbh}).then(res=>{
          if(res.qfList||res.xfList){
            if(res.qfList.length>0||res.xfList.length>0){
              let str =`该业务期房以下未匹配:${res.qfList.toString()},该业务现房以下未匹配:${res.xfList}`
              this.$confirm(str,[{text:'取消'},{text:'继续提交',onPress:async()=>{reslove()}}])
              return false
            }
          }
          reslove()
        })
      })
    },
	async validateXtfwqszmCando(ywbh) {
		let  Zlvalidate = "YES";
		await this.$http.post("/v1/business/judgeXtfwqszmCando", {ywbh:ywbh},{ bitload: false }).then(async res => {
				if(res && res.doNextOP && res.doNextOP=="YES"){
					console.log('可提交');
					Zlvalidate = "YES";
				}else{
					Zlvalidate = res.doNextOP;
				}
			}).catch(async err => {
				console.log(err);
				Zlvalidate = err;
				await this.$loading.hide();
			});
		return  Zlvalidate;
	},
    //根据ywbh获取输出信息
    ywPdfPushTrigger(item) {
      if (this.versionType.indexOf('邢台') != -1 && this.ywxh == 10155) {
        //根据ywbh获取输出信息
        this.$http.post('/v1/business/queryPdfForWorkflow', { ywbh: item.ywbh }).then(res => {
          let processHtData = res;
          if (processHtData.length > 0) {
            for (let i = 0; processHtData.length > i; i++) {
              for (let j = 0; processHtData[i].wj.length > j; j++) {
                if (processHtData[i].wj[j].mc == '抵押交易确认书') {
                  let pdfUrl = `${window.baseConfig.baseUrl}/export/file/download?isup=1&wjxh=20&id=1252&ywbh=${item.ywbh}&mustupload=true`;
                  http_no_response.post(pdfUrl);
                }
              }
            }
          }
        });
      }/* else if(this.versionType.indexOf('邢台') != -1 && this.ywxh == 8094){
		 let pdfUrl = `${window.baseConfig.baseUrl}/export/file/download?isup=1&wjxh=81&id=1604&ywbh=${item.ywbh}&mustupload=true`
		 http_no_response.post(pdfUrl) 
	  } */
    },

    //签章点击方法
    async qianZiQianZhang(item) {
      if (this.yjnr == '' || this.yjnr == null) {
        this.$message.error('意见内容不能为空')
        return false
      }
      this.$loading.show()
      let qianzhangobj = {}
      this.qianzhangkeywordArr.forEach(item => {
        if (item.ywxh == this.ywxh) {
          qianzhangobj = item
        }
      })
      await this.$http.post('/jgdzqz/deleteFlowId', { ywbh: item.ywbh })
      this.$loading.show()
      qianziqianzhang(item.ywbh, qianzhangobj.addParentFileNum, qianzhangobj.keyWord, () => { }, this.yjnr)


    },
    //回退
    huitui(item) {
      //v2/business/batch/back
      let ywbh = []
      try {
        this.selected.forEach(item => {
          ywbh.push({ ywbh: item.ywbh, hdxh: this.ywxh, yijian: this.yjnr })
        })
      } catch (error) {
        ywbh = []
      }
      if (this.yjnr != '' && this.yjnr != null) {
        if(ywbh.length>1){
          this.$http.post('v2/business/batch/back', { submitRequests: ywbh }).then(res=>{
            this.$loading.show()
            if (this.isChongQing) {
              this.$http.post('/jgdzqz/ywht', { ywbh: item.ywbh }).then(res => {
                this.searchFn()
                this.$message.success('回退成功')
                this.dialog = false
              })
            } else {
              setTimeout(() => {
                this.searchFn()
              }, 500);
              this.dialog = false
              this.$message.success('回退成功')
            }
          })
        }else{
          this.$http.post('/workflow/back', { hdxh: this.ywxh, ywbh: item.ywbh, yijian: this.yjnr }).then(res => {
            this.$loading.show()
            if (this.isChongQing) {
              this.$http.post('/jgdzqz/ywht', { ywbh: item.ywbh }).then(res => {
                this.searchFn()
                this.$message.success('回退成功')
                this.dialog = false
              })
            } else {
              setTimeout(() => {
                this.searchFn()
              }, 500);
              this.dialog = false
              this.$message.success('回退成功')
            }
          })
        }
      
      } else {
        this.$message.error('意见内容不能为空')
      }
    },



    //业务日志
    goYwrz(item) {
      this.$router.push(`/process?ywxh=${this.$route.query.ywxh}&ywbh=${item.ywbh}`)
    },
    //打开审批对话框，数据预处理
    async shenpi(item) {
      this.$loading.show()
      if (this.isChongQing) {
        let data = await this.$api.queryDetailData({ ywbh: item.ywbh })
        let vaildtest = false
        this.jindu.forEach(item => {
          if (item.name == data.hd.sjywmc && item.jindu == data.hd.hdmc) {
            if (item.ywxh != this.$route.query.ywxh) {
              vaildtest = true
            }
          }
        })
        if (vaildtest) {
          this.$message.error('该业务已被其他审核人员处理完成')
          this.$loading.hide()
          return false
        }
      }
      this.$loading.hide()
      this.ShowTiJiao = true
      this.submitywbh = item.ywbh
      if (this.ywxh == '21416') {
        this.showsubmitbox = true
        return false
      }
      if (this.ywxh == '21517') {
        this.showsubmitJD = true
        return false
      }
      if (this.ywxh == '21132') {
        this.showyushoufangan = true
        return false
      }
      if (this.ywxh == '21417' || this.ywxh == '80038') {
        this.showsubmitjghsgd = true
        return false
      }
      //形态房源复核需要打开的页面
      if (this.ywxh == '90090') {
        this.showsubmitfuhe = true
        return false
      }
      //期房退款需要打开的对话框
      if (this.ywxh == '82050') {
        this.showsubmittk = true
        return false
      }
      if (this.ywxh == '18656'&& window.baseConfig.lb.indexOf('测试')>=0) {
        this.showsubmitbhzjjg = true
        return false
      } 

      if (this.ywxh == '15807'&&item.jzhwzhtt == '商品现房'&&this.versionType.indexOf('北海')>=0) {
        this.showsubmitxsxksp = true
        return false
      }
      if ((this.ywxh == '8096' || this.ywxh == '8117') &&this.versionType.indexOf('北海')>=0) {
        this.showsubmitxsxksp = true
        return false
      }
      if (this.ywxh == '820945' ) {
        this.showsubmitjjjg = true
        return false
      }


      //这里是重庆特殊的提交方案  判断签名签字是否完成 没完成则显示签名/签章按钮
      if (this.ywxh == '21518' || this.ywxh == '21519' || this.ywxh == '21133' || this.ywxh == '21134' || this.ywxh == '21418' || this.ywxh == '80039') {
        this.$loading.show()
        let qianzhangdata = await this.$http.post('/adiAllPost/dsj-dzyq-getSignTask', { ywbh: item.ywbh })
        //先判断是否签章签字完成
        if (qianzhangdata.isExist == true && qianzhangdata.signData && qianzhangdata.signData.isFinish == true) {

        } else {
          this.ShowTiJiao = false
        }
        //这里判断价格会商二审的意见是否未通过 如果为未通过则不需要签章签字
        if (this.ywxh == '21418') {
          // let ywlc = await this.$http.get('/workflow/status/v2?ywbh=' + item.ywbh)
          // let ershen = ywlc.ywrz.filter(item => {
          //   return item.hdmc == '二审'
          // })
          // if (ershen[0].yjnr.indexOf('未通过') != -1) {
          //   this.ShowTiJiao = true
          // }
          this.ShowTiJiao = false
        }
        if (this.ywxh == '80039') {
          let ywlc = await this.$http.get('/workflow/status/v2?ywbh=' + item.ywbh)
          let ershen = ywlc.ywrz.filter(item => {
            return item.hdmc == '一审'
          })
          if (ershen[0].yjnr.indexOf('未通过') != -1) {
            this.ShowTiJiao = true
          }
        }
      }

      this.yjnr = null;
	    this.ysxkzh = null;
      this.click_item = item;
      this.dialog = true;
    },

    //详情
    async goDetailFn(item) {
      try { this.scrollTop = document.getElementById('scrollbox').scrollTop } catch (e) { }
      await this.$loading.show();
      if (item.llywmc.indexOf('房屋权属查询证明') != -1) {
		  if(this.versionType.indexOf('宝鸡') != -1){
			 this.$bit.router.push('/ownershipSearchbj', { ywbh: item.ywbh, ywxh: item.hddyxh })
		  }else{
			 this.$bit.router.push('/ownershipSearch', { ywbh: item.ywbh, ywxh: item.hddyxh }) 
		  }  
      } else if (item.llywmc.indexOf('商品房资金监管主账户调账') != -1) {
		  	this.$bit.router.push('/detail_zjjgcz', { ywbh: item.ywbh, ywxh: item.hddyxh });
      }else if (item.llywmc.indexOf('国有建设用地抵押权转移登记') != -1) {
		  	this.$bit.router.push('/detail_qf', { ywbh: item.ywbh, ywxh: item.hddyxh });
      }else if (item.llywmc.indexOf('产权更正登记') != -1) {
		  	this.$bit.router.push('/detail_cqgz', { ywbh: item.ywbh, ywxh: item.hddyxh });
      }else if (item.llywmc.indexOf('商品房资金监管主账户冲正') != -1) {
		  	this.$bit.router.push('/detail_zjjgcz', { ywbh: item.ywbh, ywxh: item.hddyxh });
      }else if (item.llywmc.indexOf('授权委托') != -1) {
        this.$bit.router.push('/detail_grsqwt', { ywbh: item.ywbh, ywxh: item.hddyxh })
      }else if (item.llywmc.indexOf('维修资金') != -1) {
        this.$bit.router.push('/detail_wxzj', { ywbh: item.ywbh, ywxh: item.hddyxh })
      }else if (item.llywmc.indexOf('授权委托') != -1) {
        this.$bit.router.push('/detail_grsqwt', { ywbh: item.ywbh, ywxh: item.hddyxh })
      }else if (item.llywmc.indexOf('存量房经纪服务合同网签新建') != -1) {
        this.$bit.router.push('/detail_jjjgwt', { ywbh: item.ywbh, ywxh: item.hddyxh })
      }else if ((item.llywmc.indexOf('经纪机构备案') != -1||item.llywmc.indexOf('经纪机构备案注销') !=-1)) {
        this.$bit.router.push('/detail_jjjg', { ywbh: item.ywbh, ywxh: item.hddyxh })
      } else if (item.llywmc.indexOf('标注') != -1) {
        this.$bit.router.push('/detail_bz', { ywbh: item.ywbh, ywxh: item.hddyxh });
      } else if (item.llywmc.indexOf('资金名录关联') != -1) {
		  	this.$bit.router.push('/zjjg_directory_relation', { ywbh: item.ywbh, ywxh: item.hddyxh });
      } else if (item.llywmc.indexOf('首次登记') != -1) {
		  	this.$bit.router.push('/detail_scdj', { ywbh: item.ywbh, ywxh: item.hddyxh });
      } else if (item.llywmc.indexOf('测绘成果备案变更') != -1) {
        this.$bit.router.push('/detail_chbg', { ywbh: item.ywbh, ywxh: item.hddyxh });
      }  else if (item.llywmc.indexOf('测绘成果备案') != -1) {
        this.$bit.router.push('/detail_chxjsl', { ywbh: item.ywbh, ywxh: item.hddyxh });
      } else if (item.llywmc.indexOf('从业主体管理限制') != -1) {
        this.$bit.router.push('/limit_detail', { ywbh: item.ywbh, ywxh: item.hddyxh, zt: this.zt })
      } else if (item.llywmc.indexOf('从业主体管理解除限制') != -1) {
        this.$bit.router.push('/limit_detail', { ywbh: item.ywbh, ywxh: item.hddyxh, zt: this.zt })
      }  else if (item.llywmc.indexOf('价格备案') != -1) {
        this.$bit.router.push('/detail_ysjgba', { ywbh: item.ywbh, ywxh: item.hddyxh })
      } else if (item.llywmc.indexOf('期转现') != -1) {
            this.$bit.router.push('/detail_qzx', { ywbh: item.ywbh, ywxh: item.hddyxh });
      } else if (item.llywmc.indexOf('现售许可') != -1) {
            this.$bit.router.push('/detailXian_Shou', { ywbh: item.ywbh, ywxh: item.hddyxh });
      }
      else {
        if (item.llywmc.indexOf('资金监管节点核定') != -1) {
          this.$bit.router.push('/zjjg_audit', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('出让国有建设用地使用权首次登记') != -1) {
          this.$bit.router.push('/detaile_tddj', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.sjywmc.indexOf('解除合同退款') != -1) {
          this.$bit.router.push('/detail_qf_tk', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf("资金监管冲正") != -1) {
          this.$bit.router.push('/fwcz_clf_cz', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('存量房资金监管') != -1) {
          this.$bit.router.push('/detail_clf_zijin', { ywbh: item.ywbh, ywxh: item.hddyxh });
        }else if (item.llywmc.indexOf('存量房资金监管注销') != -1) {
          this.$bit.router.push('/detail_clf_zijin', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf("现售备案新建") != -1) {
          this.$bit.router.push('/bhxsba_xq', { ywbh: item.ywbh, ywxh: item.hddyxh });
        }else if (item.llywmc.indexOf("现售备案变更") != -1) {
          this.$bit.router.push('/bhxsba_xq', { ywbh: item.ywbh, ywxh: item.hddyxh });
        }else if (item.llywmc.indexOf("现售备案注销") != -1) {
          this.$bit.router.push('/bhxsba_xq', { ywbh: item.ywbh, ywxh: item.hddyxh });
        }else if (item.llywmc.indexOf('存量房资金监管退款') != -1) {
          this.$bit.router.push('/detail_clf_zijin', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('存量房买卖更内容') != -1) {
          this.$bit.router.push('/fwmm_clf_bg', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('资金监管协议') != -1) {
          this.$bit.router.push('/zjjg_create', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.sjywmc.indexOf('商品房资金监管子账户冲正') != -1) {
          this.$bit.router.push('/detail_zjjgcz', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('资金监管收款') != -1) {
          this.$bit.router.push('/zjjg_collect', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('资金监管付款') != -1) {
          this.$bit.router.push('/zjjg_pay', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('宗地更正') != -1 || item.llywmc.indexOf('幢更正') != -1 || item.llywmc.indexOf('项目更正') != -1) {
          await this.$loading.hide()
          this.$bit.router.push('/detail_gengzheng', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('预售许可') != -1) {
          if (item.sjywmc.indexOf('单位管理') != -1) {
            await this.$loading.hide()
            this.$bit.router.push('/detail_dtyq_ywbh', { ywbh: item.ywbh, ywxh: item.hddyxh });
          } else if (item.sjywmc.indexOf('价格会商') != -1) {
            await this.$loading.hide()
            this.$bit.router.push('/detail_dtyq_ywbh', { ywbh: item.ywbh, ywxh: item.hddyxh });
          } else if (item.sjywmc.indexOf('价格再会商') != -1) {
            await this.$loading.hide()
            this.$bit.router.push('/detail_dtyq_ywbh', { ywbh: item.ywbh, ywxh: item.hddyxh });
          }
          else if (item.sjywmc.indexOf('项目管理') != -1) {
            await this.$loading.hide()
            this.$bit.router.push('/detail_dtyq_ywbh', { ywbh: item.ywbh, ywxh: item.hddyxh });
          } else if (item.sjywmc.indexOf('进度勘察') != -1) {
            await this.$loading.hide()
            this.$bit.router.push('/detail_dtyq_ywbh', { ywbh: item.ywbh, ywxh: item.hddyxh });
          } else if (item.sjywmc.indexOf('预售许可变更') != -1) {
            await this.$loading.hide()
            this.$bit.router.push('/detailYuShou_bg', { ywbh: item.ywbh, ywxh: item.hddyxh });
          } /* else if (item.sjywmc.indexOf('预售许可新建') != -1 && this.versionType.indexOf('盐城') != -1) {
            await this.$loading.hide()
            this.$bit.router.push('/detailYuShou_ycysxk', { ywbh: item.ywbh, ywxh: item.hddyxh });
          } */
          else {
            this.$bit.router.push('/detailYuShou', { ywbh: item.ywbh, ywxh: item.hddyxh });
          }
        } else if (item.llywmc.indexOf('预售方案新建') != -1) {
          await this.$loading.hide();
          this.$bit.router.push('/detailYuShou', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('预售方案') != -1) {
          await this.$loading.hide();
          this.$bit.router.push('/detailXiaoShou', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('建设进度查勘') != -1) {
          this.$bit.router.push('/detailys_jsjd', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('幢价格会商') != -1) {
          this.$bit.router.push('/detailys_zjghs', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('房源委托注销') != -1) {
          this.$bit.router.push('/fwwt_xq', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('房源发布注销') != -1) {
          this.$bit.router.push('/fwfb_xq', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('现售许可') != -1) {
          this.$bit.router.push('/detailXianShou', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf("房源委托") != -1) {
          this.$bit.router.push('/fwwt_xq', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('存量房房源核验') != -1) {
          this.$bit.router.push('/detail_ydfyfb', { ywbh: item.ywbh, ywxh: item.hddyxh });
        }else if (item.llywmc.indexOf('房源发布') != -1) {
          this.$bit.router.push('/fwfb_xq', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('房源复核') != -1) {
          this.$bit.router.push('/fwfh_xq', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('单位新建') != -1) {
          this.$bit.router.push('/ctt/res/ndw/yw/detail', {
            ywbh: item.ywbh,
            ywdl: 6518,
            ywxh: item.hddyxh,
          }, true)
        } else {
          if (this.$bit.isStaffFn(item, item) === '是') {
            if (item.sjywmc.indexOf('存量房买卖合同注销') != -1) {
              this.$bit.router.push('/detail_clf', { ywbh: item.ywbh, ywxh: item.hddyxh });
            } else {
              this.$bit.router.push('/detail_staff', { ywbh: item.ywbh, ywxh: item.hddyxh });
            }

          } else if (((item.xgrdwjs && item.xgrdwjs.indexOf('经纪企业') != -1) || (item.xgr && item.xgr.yd_xgr && item.xgr.yd_xgr.dwlb.indexOf('经纪企业') != -1)) && item.sjywmc.indexOf('抵(抵押)') == -1 && item.jfjfz != '是') {
            if (this.versionType.indexOf('重庆') != -1 || this.versionType.indexOf('连云港') != -1) {
              this.$bit.router.push('/fwmm_xq', { ywbh: item.ywbh, ywxh: item.hddyxh });
            } else {
              this.$bit.router.push('/detail_zjr', { ywbh: item.ywbh, ywxh: item.hddyxh });
            }
          } else if (item.llywmc.indexOf('现房') != -1) {
            this.$bit.router.push('/detail_xf', { ywbh: item.ywbh, ywxh: item.hddyxh });
          } else if (item.llywmc.indexOf('期房') != -1) {
            this.$bit.router.push('/detail_qf', { ywbh: item.ywbh, ywxh: item.hddyxh });
          } else if (item.llywmc.indexOf('存量房') != -1) {
            if (this.versionType.indexOf('重庆') != -1 || this.versionType.indexOf('连云港') != -1) {
              if (item.sjywmc.indexOf('抵(抵押)') > 0) {
                if (this.versionType.indexOf('重庆') != -1) {
                  this.$bit.router.push('/detail_diya', { ywbh: item.ywbh, ywxh: item.hddyxh });
                } else {
                  this.$bit.router.push('/detail_clf', { ywbh: item.ywbh, ywxh: item.hddyxh });
                }
              }
              if (item.sjywmc.indexOf('存量房买卖抵(买卖)') >= 0 || item.sjywmc.indexOf('存量房转移（买卖）') >= 0) {
                this.$bit.router.push('/fwmm_xq', { ywbh: item.ywbh, ywxh: item.hddyxh });
              } else {
                this.$bit.router.push('/detail_clf', { ywbh: item.ywbh, ywxh: item.hddyxh });
              }
            } else {
              this.$bit.router.push('/detail_clf', { ywbh: item.ywbh, ywxh: item.hddyxh });
            }

          } else {
            this.$bit.router.push('/detail', { ywbh: item.ywbh, ywxh: item.hddyxh });
          }
        }
      }
    },
    output() {
      let a = document.createElement("a")
      let str = this.link + 52185
      if (this.obj_daochu.time) {
        str += `_kssj:${this.obj_daochu.time[0]}`
      } else {
        str += `_kssj:1970-01-01 00:00:00`
      }
      if (this.obj_daochu.time) {
        str += `_jssj:${this.obj_daochu.time[1]}`
      } else {
        str += `_jssj:${this.$bit.bitDateFormat(new Date()).slice(0, 10)} 00:00:00`
      }
      if (this.obj_daochu.yh) {
        str += `_jdyh:${this.obj_daochu.yh}`
      } else {
        str += `_jdyh:`
      }
      if (this.obj_daochu.fwzl) {
        str += `_fwzl:${this.obj_daochu.fwzl}`
      } else {
        str += `_fwzl:`
      }
      if (this.obj_daochu.msf) {
        str += `_msf:${this.obj_daochu.msf}`
      } else {
        str += `_msf:`
      }
      if (this.obj_daochu.zmf) {
        str += `_zmf:${this.obj_daochu.zmf}`
      } else {
        str += `_zmf:`
      }
      if (this.obj_daochu.ywbh) {
        str += `_ywbh:${this.obj_daochu.ywbh}`
      } else {
        str += `_ywbh:`
      }
      a.setAttribute("href", str)
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
    },

    watchzzl(){
        this.yewuItems.forEach(item=>{
          try{
            item.zzzl = item.zzl + '共' +item.ldhTmp.length+'幢'
          }catch(e){}
        })

      
    },
  }
}
</script>

<style lang="scss" scoped>
.yewu-box {
  height: calc(100% - 60px);
  overflow: hidden;
  width: 100%;
  box-sizing: border-box;
  padding: 10px;
}
.table-div {
  width: 100%;
  overflow-y: auto;
  height: 0px;
}

@media screen and (min-width: 960px) {
  .search-div {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: nowrap;
    flex-direction: column;
    margin-top: 6px;
    .r {
      width: 80%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: nowrap;
      padding: 0 8px;
      margin-bottom: 10px;
      .search-input {
        flex: 2;
        margin-right: 20px;
      }
    }
  }
}
@media screen and (max-width: 959px) {
  .search-div {
    margin-top: 6px;
    .r {
      text-align: right;
    }
  }
}

.isactive::before {
  position: absolute;
  top: 0px;
  left: 0px;
  width: 5px;
  height: 100%;

  background: #ffb25a;
  content: "";
}
.huituianniu {
  background: #f54743 !important;
  border-color: #f54743 !important;
  color: #fff;
  border-radius: 3px;
}
.tijiaoanniu {
  background: #1d87d1 !important;
  border-color: #1d87d1 !important;
  color: #fff;
  border-radius: 3px;
}
.checkBox {
  display: inline;
}
</style>

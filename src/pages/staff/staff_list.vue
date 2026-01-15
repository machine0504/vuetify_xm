<template>
  <div class="page-list px-4 py-3" v-if="!isLoad">
    <!-- 提示信息 -->
    <template>
      <div class="tip-div" ref="tipDiv">
        <!-- <template v-if="isMiddleman">
					<span>{{zjrData.userinfo.grqch}}({{zjrData.dwinfo.dwqch}})邀请您授权!</span>
					<span>{{nameExit(ywdy.hddy.sjywmc)}}</span>
				</template> -->
      </div>
    </template>
    <!-- 查询 -->
    <template>
      <div class="search-div" ref="searchDiv">
				<template v-if="ywxh&&ywxh=='18326'">
					<div class="r">
					  <!-- 面对面 -->
					  <template>
					    <bit-input class="search-input" v-model="searchData.grqch" required auto-grow label="单位全称" placeholder="请输入单位全称"></bit-input>
					    <bit-input class="search-input" v-model="searchData.zjhm" required auto-grow label="证件号码" placeholder="请输入证件号码"></bit-input>
              
					  </template>
					</div>
					<div class="r">
					  <!-- 面对面 -->
					  <template>
					    <bit-input class="search-input" v-model="searchData.xmmc" auto-grow label="项目名称" placeholder="请输入项目名称"></bit-input>
					    <bit-input class="search-input" v-model="searchData.xmzl" auto-grow label="项目坐落" placeholder="项目坐落"></bit-input>
					  </template>
					  <v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="searchFn5">
					    <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
					    搜索
					  </v-btn>
					</div>
				</template>
        <template v-else-if="ywxh&&(ywxh=='15941'||ywxh=='81055'||ywxh=='82055')">
					<div class="r">
					  <!-- 面对面 -->
					  <template>
					    <bit-input class="search-input" v-model="searchData.grqch" required auto-grow label="单位全称" placeholder="请输入单位全称"></bit-input>
					    <bit-input class="search-input" v-model="searchData.zjhm" required auto-grow label="证件号码" placeholder="请输入证件号码"></bit-input>
              <bit-input class="search-input" v-model="searchData.zddm" required auto-grow label="宗地代码" placeholder="请输入宗地代码"></bit-input>
              <v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="searchFn_scdj">
					    <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
					    搜索
					  </v-btn>
					  </template>
					</div>
			
				</template>
        <!-- 20230802 铜陵 面对面修改查询条件 全称 证件号码 合同号 -->
        <template v-else-if="
            versionType.indexOf('铜陵') != -1 && ywdy.hddy.llywmc === '商品期房转移：网签资管备案|收款|预告登记新建'
          ">
          <div class="r">
            <!-- 面对面 -->
            <template>
              <bit-input class="search-input" v-model="searchData.grqch" required auto-grow label="全称" placeholder="请输入全称"></bit-input>
              <bit-input class="search-input" v-model="searchData.zjhm" required auto-grow label="证件号码" placeholder="请输入证件号码"></bit-input>
              <bit-input class="search-input" v-model="searchData.hdjdydm" auto-grow label="不动产单元号" placeholder="请输入不动产单元号"></bit-input>
              <bit-input class="search-input" v-model="searchData.jyywzmhm" auto-grow label="备案号" placeholder="请输入备案号"></bit-input>
              <bit-input class="search-input" v-model="searchData.djywzmzshm" auto-grow label="所有权证号" placeholder="输入所有权证号,可精确查找"></bit-input>
              <bit-input class="search-input" v-model="searchData.fwzl" auto-grow label="坐落" placeholder="输入坐落,可精确查找"></bit-input>
            </template>
            <v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="searchFn4">
              <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
              搜索
            </v-btn>
          </div>
        </template>
        <template v-else-if="versionType.indexOf('铜陵') != -1 &&ywxh&&(ywxh=='15851'||ywxh=='17011')">
          <div class="r">
            <!-- 铜陵期房预抵押 -->
            <template>
              <bit-input class="search-input" v-model="searchData.grqch" required auto-grow label="全称" placeholder="请输入全称"></bit-input>
              <bit-input class="search-input" v-model="searchData.zjhm" required auto-grow label="证件号码" placeholder="请输入证件号码"></bit-input>
              <bit-input class="search-input" v-model="searchData.hdjdydm" auto-grow label="不动产单元号" placeholder="请输入不动产单元号"></bit-input>
              <bit-input class="search-input" v-model="searchData.djywzmzshm" auto-grow label="所有权证号" placeholder="输入所有权证号,可精确查找"></bit-input>
              <bit-input class="search-input" v-model="searchData.fwzl" auto-grow label="坐落" placeholder="输入坐落,可精确查找"></bit-input>
            </template>
            <v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="searchFn6">
              <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
              搜索
            </v-btn>
          </div>
        </template>
        <template v-else-if="ywxh&&ywxh=='92300'">
          <div class="r">
            <!-- 商品房预告登记注销 -->
            <template>
              <bit-input class="search-input" v-model="searchData.grqch" required auto-grow label="全称" placeholder="请输入全称"></bit-input>
              <bit-input class="search-input" v-model="searchData.zjhm" required auto-grow label="证件号码" placeholder="请输入证件号码"></bit-input>
              <bit-input v-if="versionType.indexOf('铜陵')<0" class="search-input" v-model="searchData.hdjdydm" required auto-grow label="不动产单元号" placeholder="请输入不动产单元号"></bit-input>
              <bit-input v-else class="search-input" v-model="searchData.hdjdydm"  auto-grow label="不动产单元号" placeholder="请输入不动产单元号"></bit-input>
            </template>
            <v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="searchFn6">
              <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
              搜索
            </v-btn>
          </div>
        </template>
        <template v-else-if="
            ywdy.hddy.llywmc.indexOf('期房限制') != -1 &&
            $bit.isStaffFn() === '是'
          ">
          <div class="r">
            <!-- 期房 -->
            <template v-if="ywdy.hddy.llywmc.indexOf('期房') != -1">
              <bit-input class="search-input" v-model="searchData.keyWord" required auto-grow label="关键词" placeholder="请输入全称、证件号码、项目名称"></bit-input>
              <bit-input class="search-input" v-model="searchData.hdjdydm" auto-grow label="不动产单元号" placeholder="输入28位不动产单元号,可精确查找"></bit-input>
            </template>
          </div>
          <div class="r">
            <!-- 面对面 -->
            <template>
              <bit-input class="search-input" v-model="searchData.djywzmzshm" auto-grow label="所有权证号" placeholder="输入所有权证号,可精确查找"></bit-input>
              <bit-input class="search-input" v-model="searchData.fwzl" auto-grow label="坐落" placeholder="输入坐落,可精确查找"></bit-input>
            </template>
            <v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="searchFn3">
              <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
              搜索
            </v-btn>
          </div>
        </template>
        <template v-else-if="
            ywdy.hddy.sjywmc.indexOf('在建工程抵押') != -1 &&
            versionType.indexOf('济源') != -1
          ">
          <div class="r">
            <bit-input class="search-input" v-model="searchData.keyWord" required auto-grow label="关键词" placeholder="请输入全称、证件号码、项目名称"></bit-input>
            <bit-input class="search-input" v-model="searchData.hdjdydm" auto-grow label="不动产单元号" placeholder="输入28位不动产单元号,可精确查找"></bit-input>
          </div>
          <div class="r">
            <bit-input class="search-input" v-model="searchData.djywzmzshm" auto-grow label="所有权证号" placeholder="输入所有权证号,可精确查找"></bit-input>
            <bit-input class="search-input" v-model="searchData.fwzl" auto-grow label="坐落" placeholder="输入坐落,可精确查找"></bit-input>
            <v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="searchFn3">
              <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
              搜索
            </v-btn>
          </div>
        </template>
        <template v-else-if="
            ywdy.hddy.sjywmc.indexOf('不动产在建工程抵押注销') != -1 
            
          ">
          <div class="r">
            <bit-input class="search-input" v-model="searchData.grqch" required auto-grow label="关键词" placeholder="请输入全称"></bit-input>
            <bit-input class="search-input" v-model="searchData.zjhm" required auto-grow label="证件号码" placeholder="请输入全称"></bit-input>
            <bit-input class="search-input" v-model="searchData.djywzmzshm" required  auto-grow label="不动产证明号" placeholder="输入不动产证明号找"></bit-input>
            <v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="searchFn_zjgcdyzx">
              <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
              搜索
            </v-btn>
          </div>
        </template>
        <template v-else-if="
            ywdy.hddy.llywmc.indexOf('现房限制') != -1 &&
            $bit.isStaffFn() === '是'
          ">
          <div class="r">
            <!-- 期房 -->
            <template v-if="ywdy.hddy.llywmc.indexOf('现房') != -1">
              <bit-input class="search-input" v-model="searchData.keyWord" required auto-grow label="关键词" placeholder="请输入全称、证件号码、项目名称"></bit-input>
              <bit-input class="search-input" v-model="searchData.hdjdydm" auto-grow label="不动产单元号" placeholder="输入28位不动产单元号,可精确查找"></bit-input>
            </template>
          </div>
          <div class="r">
            <!-- 面对面 -->
            <template>
              <bit-input class="search-input" v-model="searchData.djywzmzshm" auto-grow label="所有权证号" placeholder="输入所有权证号,可精确查找"></bit-input>
              <bit-input class="search-input" v-model="searchData.fwzl" auto-grow label="坐落" placeholder="输入坐落,可精确查找"></bit-input>
            </template>
            <v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="searchFn3">
              <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
              搜索
            </v-btn>
          </div>
        </template>
        <template v-else>
          <div class="r">
            <!-- 存量房 -->
            <template v-if="ywdy.hddy.llywmc.indexOf('存量房') != -1">
              <!-- 20230815延安添加公积金中心 -->
              <template v-if="versionType.indexOf('延安') != -1 && (grInfo.dwinfo.dwlb.indexOf('公积金中心') >= 0 || grInfo.dwinfo.dwlb == '银行')">
                <bit-select class="search-input" v-model="searchData.xzqhdm" required auto-grow label="区划" :items="xzqhdmArr" itemValue="dicvalue" itemText="dickey"></bit-select>
              </template>
              <template v-if="versionType.indexOf('宝鸡') != -1 && (grInfo.dwinfo.dwlb.indexOf('法院') >= 0 || grInfo.dwinfo.dwlb == '银行')">
                <bit-select class="search-input" v-model="searchData.xzqhdm" required auto-grow label="区划" :items="xzqhdmArr" itemValue="dicvalue" itemText="dickey"></bit-select>
              </template>
              <bit-input class="search-input" v-model="searchData.grqch" required auto-grow label="全称" placeholder="请输入全称"></bit-input>
              <bit-input class="search-input" v-model="searchData.zjhm" required auto-grow label="证件号码" placeholder="请输入证件号码"></bit-input>
              <bit-input class="search-input" v-model="searchData.hdjdydm" auto-grow label="不动产单元号" placeholder="请输入28位不动产单元号"></bit-input>
              <bit-input class="search-input" v-if="versionType.indexOf('宝鸡')>=0&&(grInfo.dwinfo.dwlb.indexOf('资规')>=0||grInfo.dwinfo.dwlb.indexOf('银行')>=0) &&this.ywdy.hddy.sjywmc == '存量房抵押注销'" required v-model="searchData.dyzmh" auto-grow label="抵押证明号" placeholder="请输入抵押证明号"></bit-input>
              <bit-input class="search-input" v-if="versionType.indexOf('铜陵')>=0&&grInfo.dwinfo.dwlb != '银行' &&this.ywdy.hddy.sjywmc == '存量房抵押注销'" required v-model="searchData.dyzmh" auto-grow label="抵押证明号" placeholder="请输入抵押证明号"></bit-input>
              <bit-input class="search-input" v-if="versionType.indexOf('宝鸡')>=0 &&this.ywdy.hddy.sjywmc == '存量房限制注销'" required v-model="searchData.jyywzmzshm" auto-grow label="查封来文字号" placeholder="请输入查封来文字号"></bit-input>
              <template v-if="
                  versionType.indexOf('铜陵') != -1 &&
                  grInfo.dwinfo.dwlb == '银行' &&
                  ywxh == '16076'
                ">
                <bit-input class="search-input" v-model="searchData.dyzmh" required auto-grow label="抵押证明号" placeholder="请输入抵押证明号"></bit-input>
              </template>
            </template>
            <!-- 现房 -->
            <template v-if="ywdy.hddy.llywmc.indexOf('现房') != -1">
              <template v-if="jfjfz">
                <template v-if="versionType.indexOf('延安') != -1">
                  <bit-input class="search-input" required v-model="searchData.jyywzmzshm" auto-grow label="合同号" placeholder="请输入合同号"></bit-input>
                  <bit-input class="search-input" required v-model="searchData.zl" auto-grow label="坐落" placeholder="请输入坐落"></bit-input>
                  <bit-input class="search-input" required v-model="searchData.zjhm" auto-grow label="证件号码" placeholder="请输入购房人证件号码"></bit-input>
                </template>
                <template v-else>
                  <bit-input class="search-input" required v-model="searchData.grqch" auto-grow label="全称" placeholder="请输入购房人全称"></bit-input>
                  <bit-input class="search-input" required v-model="searchData.zjhm" auto-grow label="证件号码" placeholder="请输入证件号码"></bit-input>
                  <bit-input v-if=" versionType.indexOf('宝鸡') <0" class="search-input"  required v-model="searchData.hdjdydm" auto-grow label="不动产单元号" placeholder="请输入28位不动产单元号"></bit-input>
                  <bit-input v-if=" versionType.indexOf('铜陵') != -1" class="search-input" v-model="searchData.jyywzmzshm"  auto-grow label="备案号" placeholder="请输入备案号"></bit-input>
                  <bit-input v-if=" versionType.indexOf('宝鸡') != -1" class="search-input" v-model="searchData.hdjdydm" auto-grow label="不动产单元号" placeholder="请输入28位不动产单元号"></bit-input>
                  <bit-input v-if=" versionType.indexOf('宝鸡') != -1" class="search-input" v-model="searchData.zl"  auto-grow label="房屋坐落" placeholder="请输入房屋坐落"></bit-input>
                </template>
              </template>
              <template v-else>
                <bit-input class="search-input" v-model="searchData.grqch" required auto-grow label="全称" placeholder="请输入全称"></bit-input>
                <bit-input class="search-input" v-model="searchData.zjhm" required auto-grow label="证件号码" placeholder="请输入证件号码"></bit-input>
                <bit-input class="search-input" v-model="searchData.hdjdydm" auto-grow label="不动产单元号" placeholder="请输入28位不动产单元号"></bit-input>
                <bit-input v-if=" versionType.indexOf('铜陵') != -1" class="search-input" v-model="searchData.jyywzmzshm"  auto-grow label="备案号" placeholder="请输入备案号"></bit-input>
              </template>
            </template>
            <!-- 期房 -->
            <template v-if="ywdy.hddy.llywmc.indexOf('期房') != -1">
              <bit-input class="search-input" v-model="searchData.grqch" required auto-grow label="全称" placeholder="请输入全称"></bit-input>
              <bit-input class="search-input" v-model="searchData.zjhm" required auto-grow label="证件号码" placeholder="请输入证件号码"></bit-input>
              <template v-if="
                  versionType.indexOf('铜陵') != -1 &&
                  ywxh == '15831'
                ">
                <bit-input class="search-input" v-model="searchData.zddm" required auto-grow label="宗地代码" placeholder="请输入宗地代码"></bit-input>
              </template>
              <template v-else-if="
                  versionType.indexOf('铜陵') != -1 &&
                  grInfo.dwinfo.dwlb == '银行' &&
                  ywxh == '17554'
                ">
                <bit-input class="search-input" v-model="searchData.fwzl" required auto-grow label="坐落" placeholder="请输入坐落"></bit-input>
              </template>
      
              <template v-else>
                <bit-input class="search-input" v-model="searchData.hdjdydm" auto-grow label="不动产单元号" placeholder="请输入28位不动产单元号"></bit-input>
              </template>
            </template>
          </div>
          <div class="r" style="justify-content: flex-end">
            <!-- 面对面 -->
            <!-- 2022-3-16 存量房买卖合同注销不显示 -->
            <template v-if="
                $bit.isStaffFn() === '是' &&
                ywdy.hddy.sjywmc !== '存量房买卖合同注销' &&
                !jfjfz
              ">
              <bit-input class="search-input" v-model="searchData.djywzmzshm" auto-grow label="所有权证号" placeholder="输入所有权证号,可精确查找"></bit-input>
              <bit-input class="search-input" v-model="searchData.fwzl" auto-grow label="坐落" placeholder="输入坐落,可精确查找"></bit-input>
            </template>
            <div>
              <template>
                <v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="searchFn1">
                  <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-card-account-details-outline</v-icon>
                  读卡
                </v-btn>
              </template>
              <v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="searchFn2">
                <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
                搜索
              </v-btn>
            </div>
          </div>
        </template>
      </div>
    </template>
    <!-- 多选 -->
    <template>
      <div ref="selectDiv" class="select-div">
        <template>
          <v-switch v-if="
              versionType.indexOf('盐城') != -1 &&
              ywdy.hddy.llywmc.indexOf('存量房') == -1 &&
              selectDivShow
            " :disabled="listData.length < 2" class="bit-list-switch" v-model="showSelect" label="住宅+车库(车位)" @change="headerFn"></v-switch>
          <v-switch v-if="multipleModel && ywdy.hddy.llywmc.indexOf('存量房') != -1" :disabled="listData.length < 2" class="bit-list-switch" v-model="showSelect" label="多选模式" @change="headerFn"></v-switch>
        </template>
      </div>
    </template>
    <!-- 查询结果 -->
    <template>
      <div ref="resultRef" class="result-div mt-1 mt-md-4 mt-lg-6">
        <v-data-table class="bit-table-2" ref="bitTable2Ref" :headers="headers" :items="listData" :height="resultRefH - 1" item-key="uuid" :mobile-breakpoint="959" hide-default-footer fixed-header disable-pagination disable-filtering disable-sort :expanded.sync="expanded" :show-select="showSelect" :single-select="false" v-model="selected" v-tablePullLoading:[listLoad]="pullLoadingFn">
          <template v-slot:header.data-table-select></template>
          <!-- 按钮 -->
          <template v-slot:item.btns="{ item }">
            <template v-if="
                ywdy.hddy.sjywmc.indexOf('现房限制') != -1
              ">
              <v-btn class="ml-1 l0" color="primary" @click="switchExpandFn(item)">
                楼盘表
                <v-icon style="width: 10px; margin-top: 2px">mdi-chevron-right</v-icon>
              </v-btn>
            </template>
            <!-- 业务办理 房 -->
            <template v-if="
                (ywdy.hddy.llywmc.indexOf('存量房') != -1 ||
                ywdy.hddy.llywmc.indexOf('现房') != -1)&&ywdy.hddy.sjywmc.indexOf('现房限制') == -1||(versionType.indexOf('铜陵') != -1 &&ywxh&&(ywxh=='15851'||ywxh=='17011'||ywxh=='92300'))
              ">
              <v-btn class="ml-1 l0" color="primary" @click="goApplyFn(item)">
                申请
                <v-icon style="width: 10px; margin-top: 2px">mdi-chevron-right</v-icon>
              </v-btn>
            </template>
            <template v-if="ywdy.hddy.llywmc.indexOf('期房') != -1||ywdy.hddy.llywmc.indexOf('国有建设用地抵押权转移登记') != -1||ywdy.hddy.llywmc.indexOf('首次登记') != -1||ywdy.hddy.llywmc.indexOf('在建工程抵押') != -1">
              <v-btn v-if="
                  ywdy.hddy.sjywmc == '期房预抵押注销'" 
                  class="ml-1 l0" color="primary" @click="ydyzx(item)">
                  申请
                <v-icon style="width: 10px; margin-top: 2px">mdi-chevron-right</v-icon>
              </v-btn>
              <v-btn v-if="ywxh=='81055'||ywxh=='82055'" 
              
                  class="ml-1 l0" color="primary" @click="gytdsyqscdj">
                  申请
                <v-icon style="width: 10px; margin-top: 2px">mdi-chevron-right</v-icon>
              </v-btn>
              <v-btn  v-else-if="ywdy.hddy.sjywmc.indexOf('在建工程抵押') != -1||ywdy.hddy.llywmc.indexOf('首次登记') != -1|| (versionType.indexOf('铜陵') != -1&&ywdy.hddy.sjywmc.indexOf('期房买卖') != -1)" class="ml-1 l0" color="primary" @click="switchExpandFn(item)">
                楼盘表
                <v-icon style="width: 10px; margin-top: 2px">mdi-chevron-right</v-icon>
              </v-btn>
              <v-btn v-else-if="
                  ywdy.hddy.sjywmc == '期房限制备案新建' 
                " class="ml-1 l0" color="primary" @click="switchExpandFn(item)">
                楼盘表
                <v-icon style="width: 10px; margin-top: 2px">mdi-chevron-right</v-icon>
              </v-btn>
              <template v-else>
                <v-btn v-if="!(versionType.indexOf('铜陵') != -1 &&ywxh&&(ywxh=='15851'||ywxh=='17011'))" class="ml-1 l0" color="primary" @click="goLPBFn(item)">
                  楼盘表
                  <v-icon style="width: 10px; margin-top: 2px">mdi-chevron-right</v-icon>
                </v-btn>
              </template>
            </template>
          </template>
          <template v-slot:expanded-item="{ headers, item }">
            <td :colspan="headers.length" class="py-3 px-3 pt-2">
              <lpb :hddy="ywdy.hddy" :zl="item.zl" :data="item.lpb" :height="+resultRefH - 150" ref="lpb" :showSelectMs="showSelectMs"></lpb>
            </td>
          </template>
          <!-- 权利人列 -->
          <template v-slot:item.grqch="{ item }">
              <span v-if="$store.getters['desensitize/isShowAll']">{{ item.grqch }}</span>
              <span v-else>{{ $desensitize.name(item.grqch) }}</span>
          </template>
          <!-- 是否已查封 -->
          <template v-slot:item.sfcf="{ item }">
            <!-- 业务办理 房 -->
            <template>
              <span v-if="item.sfcf == '是'" style="color: #ff5252; font-weight: 700">{{ item.sfcf }}</span>
              <span v-else style="font-weight: 700">{{ item.sfcf }}</span>
            </template>
          </template>

          <!-- 是否已抵押 -->
          <template v-slot:item.sfdy="{ item }">
            <!-- 业务办理 房 -->
            <template>
              <span v-if="item.sfdy == '是'" style="color: #ff5252; font-weight: 700">{{ item.sfdy }}</span>
              <span v-else style="font-weight: 700">{{ item.sfdy }}</span>
            </template>
          </template>

          <!-- 是否已落宗 -->
          <template v-slot:item.hdjdydm="{ item }">
            <!-- 业务办理 房 -->
            <template>
              <span v-if="item.hdjdydm && item.hdjdydm.length == 28" style="font-weight: 700">是</span>
              <span v-else style="color: #ff5252; font-weight: 700">否</span>
            </template>
          </template>

          <!-- 备注 -->
          <template v-slot:item.bz="{ item }">
            <template>
              <span v-if="item.bz" style="color: #ff5252">{{ item.bz }}</span>
            </template>
          </template>

          <!-- 多选车位勾选抵押 -->
          <template v-slot:item.sfcjdyyw="{ item }">
            <!-- 业务办理 房 -->
            <template v-if="ywdy.hddy.sjywmc.indexOf('抵(买卖)') != -1">
              <span v-if="(item.ghyt + '').indexOf('住宅') != -1">{{
                sfcjdyywFn("是", item)
              }}</span>
              <span v-else>
                <!-- <v-radio-group v-model="item.sfcjdyyw" row>
									<v-radio label="是" value="是"></v-radio>
									<v-radio color="#ff5252" label="否" value="否" selected></v-radio>
								</v-radio-group> -->
                <bit-checkbox radio v-model="item.sfcjdyyw" :items="[
                    { text: '是', value: '是' },
                    { text: '否', value: '否', color: '#ff5252' },
                  ]"></bit-checkbox>
              </span>
            </template>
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
    </template>
    <!-- 申请按钮 -->
    <div class="create-btn-div" v-if="showSelect">
      <span v-if="ywdy.hddy.sjywmc == '期房限制备案新建'" class="create-btn" title="申请" @click.prevent="xzbasqxg">申请</span>
      <span v-else-if="ywdy.hddy.sjywmc  == '现房限制新建'" class="create-btn" title="申请" @click.prevent="xfxzbasq">申请</span>
      <span v-else-if="ywdy.hddy.sjywmc.indexOf('在建工程抵押')>=0||ywdy.hddy.sjywmc  == '首次登记'||(versionType.indexOf('铜陵') != -1&&ywdy.hddy.sjywmc.indexOf('期房买卖') != -1)" class="create-btn" title="申请" @click.prevent="zjgcdy">申请</span>
      <span v-else class="create-btn" title="申请" @click.prevent="goApplyFn1">申请</span>
    </div>
    <!-- 单位列表 -->
    <template>
      <v-dialog v-model="dwlistDialog" scrollable width="700px">
        <v-card>
          <v-card-title>
            <span style=" font-size: 16px">请选择身份</span>
            <v-spacer></v-spacer>
            <v-btn small depressed text color="error" @click="dwlistDialog = false"><span style="font-weight: 500; font-size: 20px; letter-spacing: 2px">关闭</span></v-btn>
          </v-card-title>
          <v-card-text>
            <v-list>
              <v-list-item-group>
                <v-list-item class="list-item" v-for="(item, index) in dwlistData" :key="index" @click="searchFn(item)">
                  <span style="display: inline-block; letter-spacing: 1px">
                    {{ item.grqch }}
                  </span>
                </v-list-item>
              </v-list-item-group>
            </v-list>
          </v-card-text>
        </v-card>
      </v-dialog>
    </template>
  </div>
</template>

<script>
import {
  formRules
} from "@/common/validate-rules.js";
import lpb from "@/components/modules/lpb.vue";
export default {
  name: "list_staff",
  components: {
    lpb
  },
  data() {
    return {
      formRules,
      grInfo: JSON.parse(this.$bit.storage.getItem("_userinfo")),
      versionType: window.baseConfig.versionType,
      xzqhdmArr: [],
      isLoad: true,
      listLoad: true,
      resultRefH: 0,
      selectDivShow: false,
      jfjfz: false,
      xmmc: "",
      pageData: {
        currPageNo: 1, //当前页
        pageSize: 20, //每页显示多少
        pageTotal: 0, //总页数
        total: 0, //总数
      },
      headers: [],
      listData: [],
      showSelect: false,
      selected: [],
      ywxh: "",
      ywdy: {},
      searchData: {
        grqch: "",
        dqdwlb: "",
        zjhm: "",
        zl: "",
      },
      dwlistDialog: false,
      dwlistData: [],
      //读卡时带入yd地址
      ydgr_dz: "",
      multipleModel: false,
      expanded: [],
      //是否默认开启选择模式 不展示
      showSelectMs:true,
      //国有土地出让特别处理
      gytdcrData:null,
      jsscdj:null
    };
  },
  created() { 

  },
  watch: {},
  async mounted() {
    this.searchData = this.$getSearch("list_staff");
    this.isLoad = true;
    let size = Math.ceil(window.innerHeight / 50) + 2;
    console.log("pagesize", size);
    this.pageData.pageSize = size > 5 ? size : 5;
    this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
    if (this.$root.$children[0].$refs.externalDevices) {
      this.externalDevices = this.$root.$children[0].$refs.externalDevices;
    }
    if (+this.$route.query.jfjfz == 1) {
      this.jfjfz = true;
    }
    await this.init();
  },
  async beforeRouteEnter(to, from, next) {
    next();
  },
  methods: {
    //上拉加载
    async pullLoadingFn() {
      if (this.listLoad == false) {
        await this.$loading.show();
        this.pageData.currPageNo++;
        this.listLoad = true;
        if (this.ywdy.hddy.sjywmc == "存量房买卖合同注销") {
          await this.getListDataFn1(this.searchData);
        } else if (this.ywdy.hddy.llywmc.indexOf("存量房") != -1) {
          await this.getListDataCLFFn(this.searchData, true);
        } else if (this.ywdy.hddy.llywmc.indexOf("期房") != -1||(this.ywxh&&this.ywxh=='92300')) {
          await this.getListDataQFFn(this.searchData, true);
        } else if (this.ywdy.hddy.llywmc.indexOf("现房") != -1) {
          await this.getListDataXFFn(this.searchData, true);
        }else if (this.ywdy.hddy.llywmc.indexOf("不动产在建工程抵押注销") != -1) {
          await this.getListDataQFFn(this.searchData, true);
        }
      }
    },
    //初始化
    async init() {
      if (this.$route.query.ywxh) {
        await this.$loading.show();
        this.ywxh = this.$route.query.ywxh;
        //资规发起 不初始赋值
        console.log("初始化...");
        this.pageData.currPageNo = 1;
        this.listData = [];
        await this.getYwdyFn(async () => {
          //行政区划
          if (
            this.ywdy.hddy.llywmc.indexOf("存量房") != -1 &&
            (this.versionType.indexOf("延安") != -1 ||
              this.versionType.indexOf("宝鸡") != -1)
          ) {
            if (this.versionType.indexOf("延安") != -1 && (this.grInfo.dwinfo.dwlb == "银行" || this.grInfo.dwinfo.dwlb == "公积金中心")) {
              this.xzqhdmArr = this.$bit.returnQXArrFn("610600");
            } else if (this.versionType.indexOf("宝鸡") != -1 && (this.grInfo.dwinfo.dwlb.indexOf('法院') >= 0 ||this.grInfo.dwinfo.dwlb == "银行")) {
              this.xzqhdmArr = this.$bit.returnQXArrFn("610300");
            } else if (
              this.grInfo.dwinfo.dwlb.indexOf("资规") != -1 ||
              this.grInfo.dwinfo.dwlb.indexOf("住建") != -1 ||
              this.grInfo.dwinfo.dwlb.indexOf("法院") != -1 ||
              this.grInfo.dwinfo.dwlb.indexOf("审批") != -1
            ) {
              this.searchData.xzqhdm = this.grInfo.dwinfo.xzqhxh;
            }
          }
          if(this.jfjfz&&this.versionType.indexOf("宝鸡") != -1){
            this.searchData.xzqhdm = this.grInfo.dwinfo.xzqhxh;
          }

          if(this.grInfo.dwinfo.dwqch=="宝鸡市不动产登记中心"){
              this.searchData.xzqhdm = ''
            // delete this.searchData.xzqhdm
          }

          this.headerFn();
          this.isLoad = false;
          this.listLoad = false;
          await this.$loading.hide();
          this.btnTypeFn();
        });
      } else {
        this.$confirm("业务序号不能为空!", [{
          text: "知道了"
        }]);
        return false;
      }
    },
    //初始化header
    headerFn(val) {
      this.selected = [];
      if (val == void 0) {
        val = false;
      }
      //2022-3-16 存量房合同买卖注销表头
      if (this.ywdy.hddy.sjywmc == "存量房买卖合同注销") {
        this.headers = [{
          text: "业务编号",
          align: "center",
          sortable: false,
          class: "bit-table-header",
          value: "ywbh",
        },
        {
          text: "买方",
          align: "center",
          sortable: false,
          class: "bit-table-header",
          value: "buyer",
        },
        {
          text: "卖方",
          align: "center",
          sortable: false,
          class: "bit-table-header",
          value: "seller",
        },
        {
          text: "坐落",
          align: "center",
          sortable: false,
          class: "bit-table-header",
          value: "location",
        },
        {
          text: "不动产单元号",
          align: "center",
          sortable: false,
          class: "bit-table-header",
          value: "houseId",
        },
        {
          text: "操作",
          align: "center",
          sortable: false,
          class: "bit-table-header",
          width: "20%",
          value: "btns",
        },
        ];
      } else if (val) {
				if (this.ywdy.hddy.sjywmc.indexOf("抵(买卖)") != -1) {
          if (
            this.ywdy.hddy.llywmc.indexOf("存量房") != -1 ||
            this.ywdy.hddy.llywmc.indexOf("现房") != -1
          ) {
            this.headers = [{
              text: "权利人",
              align: "center",
              sortable: false,
              class: "bit-table-header",
              value: "grqch",
            },
            {
              text: "坐落",
              align: "center",
              sortable: false,
              class: "bit-table-header",
              value: "zl",
            },
            {
              text: "是否已查封",
              align: "center",
              sortable: false,
              class: "bit-table-header",
              value: "sfcf",
            },
            {
              text: "是否已抵押",
              align: "center",
              sortable: false,
              class: "bit-table-header",
              value: "sfdy",
            },
            {
              text: "是否已落宗",
              align: "center",
              sortable: false,
              class: "bit-table-header",
              value: "hdjdydm",
            },
            {
              text: "规划用途",
              align: "center",
              sortable: false,
              class: "bit-table-header",
              value: "ghyt",
            },
            {
              text: "备注",
              align: "center",
              sortable: false,
              class: "bit-table-header",
              value: "bz",
            },
            {
              text: "是否抵押",
              align: "center",
              sortable: false,
              class: "bit-table-header",
              value: "sfcjdyyw",
            },
            ];
            if(this.versionType.indexOf('铜陵')>=0){
              this.headers.splice(5, 0, { text: '是否已居住', align: 'center', sortable: false, class: 'bit-table-header', value: 'sfjz' })
            }
          } else if (this.ywdy.hddy.llywmc.indexOf("期房") != -1) {
            if (this.versionType.indexOf("延安") != -1) {
              this.headers = [{
                text: "项目名称",
                align: "center",
                sortable: false,
                class: "bit-table-header",
                width: "20%",
                value: "xmmc",
              },
              {
                text: "建筑物名称",
                align: "center",
                sortable: false,
                class: "bit-table-header",
                width: "20%",
                value: "lh",
              },
              {
                text: "坐落",
                align: "center",
                sortable: false,
                class: "bit-table-header",
                width: "30%",
                value: "zl",
              },
              {
                text: "操作",
                align: "center",
                sortable: false,
                class: "bit-table-header",
                width: "20%",
                value: "btns",
              },
              ];
            } else {
              this.headers = [{
                text: "小区/院号",
                align: "center",
                sortable: false,
                class: "bit-table-header",
                width: "20%",
                value: "xq",
              },
              {
                text: "坐落",
                align: "center",
                sortable: false,
                class: "bit-table-header",
                width: "30%",
                value: "zl",
              },
              {
                text: "操作",
                align: "center",
                sortable: false,
                class: "bit-table-header",
                width: "20%",
                value: "btns",
              },
              ];
            }
          }
        } else {
          if (
            this.ywdy.hddy.llywmc.indexOf("存量房") != -1 ||
            this.ywdy.hddy.llywmc.indexOf("现房") != -1
          ) {
            this.headers = [{
              text: "权利人",
              align: "center",
              sortable: false,
              class: "bit-table-header",
              value: "grqch",
            },
            {
              text: "坐落",
              align: "center",
              sortable: false,
              class: "bit-table-header",
              value: "zl",
            },
            {
              text: "是否已查封",
              align: "center",
              sortable: false,
              class: "bit-table-header",
              value: "sfcf",
            },
            {
              text: "是否已抵押",
              align: "center",
              sortable: false,
              class: "bit-table-header",
              value: "sfdy",
            },
            {
              text: "是否已落宗",
              align: "center",
              sortable: false,
              class: "bit-table-header",
              value: "hdjdydm",
            },
            {
              text: "规划用途",
              align: "center",
              sortable: false,
              class: "bit-table-header",
              value: "ghyt",
            },
            {
              text: "备注",
              align: "center",
              sortable: false,
              class: "bit-table-header",
              value: "bz",
            },
            ];
            if(this.versionType.indexOf('铜陵')>=0){
              this.headers.splice(5, 0, { text: '是否已居住', align: 'center', sortable: false, class: 'bit-table-header', value: 'sfjz' })
            }
          } else if (this.ywdy.hddy.llywmc.indexOf("期房") != -1) {
            if (this.versionType.indexOf("延安") != -1) {
              this.headers = [{
                text: "项目名称",
                align: "center",
                sortable: false,
                class: "bit-table-header",
                width: "20%",
                value: "xmmc",
              },
              {
                text: "建筑物名称",
                align: "center",
                sortable: false,
                class: "bit-table-header",
                width: "20%",
                value: "lh",
              },
              {
                text: "坐落",
                align: "center",
                sortable: false,
                class: "bit-table-header",
                width: "30%",
                value: "zl",
              },
              {
                text: "操作",
                align: "center",
                sortable: false,
                class: "bit-table-header",
                width: "20%",
                value: "btns",
              },
              ];
            } else {
              this.headers = [{
                text: "小区/院号",
                align: "center",
                sortable: false,
                class: "bit-table-header",
                width: "20%",
                value: "xq",
              },
              {
                text: "坐落",
                align: "center",
                sortable: false,
                class: "bit-table-header",
                width: "30%",
                value: "zl",
              },
              {
                text: "操作",
                align: "center",
                sortable: false,
                class: "bit-table-header",
                width: "20%",
                value: "btns",
              },
              ];
            }
          }
        }
      } else {
        if(this.ywdy.hddy.llywmc.indexOf("国有资产查询") != -1){
					this.headers = [{
					  text: "权利人",
					  align: "center",
					  sortable: false,
					  class: "bit-table-header",
					  value: "grqch",
					},
					{
					  text: "坐落",
					  align: "center",
					  sortable: false,
					  class: "bit-table-header",
					  value: "zl",
					},
					{
					  text: "是否已查封",
					  align: "center",
					  sortable: false,
					  class: "bit-table-header",
					  value: "sfcf",
					},
					{
					  text: "是否已抵押",
					  align: "center",
					  sortable: false,
					  class: "bit-table-header",
					  value: "sfdy",
					},
					{
					  text: "是否已落宗",
					  align: "center",
					  sortable: false,
					  class: "bit-table-header",
					  value: "hdjdydm",
					},
					{
					  text: "规划用途",
					  align: "center",
					  sortable: false,
					  class: "bit-table-header",
					  value: "ghyt",
					},
					{
					  text: "备注",
					  align: "center",
					  sortable: false,
					  class: "bit-table-header",
					  value: "bz",
					},
					];
				}else if (
          this.ywdy.hddy.llywmc.indexOf("存量房") != -1 ||
          this.ywdy.hddy.llywmc.indexOf("现房") != -1||(this.versionType.indexOf('铜陵') != -1 &&this.ywxh&&(this.ywxh=='15851'||this.ywxh=='17011'))
        ) {
          this.headers = [{
            text: "权利人",
            align: "center",
            sortable: false,
            class: "bit-table-header",
            value: "grqch",
          },
          {
            text: "坐落",
            align: "center",
            sortable: false,
            class: "bit-table-header",
            value: "zl",
          },
          {
            text: "是否已查封",
            align: "center",
            sortable: false,
            class: "bit-table-header",
            value: "sfcf",
          },
          {
            text: "是否已抵押",
            align: "center",
            sortable: false,
            class: "bit-table-header",
            value: "sfdy",
          },
          {
            text: "是否已落宗",
            align: "center",
            sortable: false,
            class: "bit-table-header",
            value: "hdjdydm",
          },
          {
            text: "规划用途",
            align: "center",
            sortable: false,
            class: "bit-table-header",
            value: "ghyt",
          },
          {
            text: "备注",
            align: "center",
            sortable: false,
            class: "bit-table-header",
            value: "bz",
          },
          {
            text: "操作",
            align: "center",
            sortable: false,
            class: "bit-table-header",
            width: "20%",
            value: "btns",
          },
          ];
          if(this.versionType.indexOf('铜陵')>=0){
            this.headers.splice(5, 0, { text: '是否已居住', align: 'center', sortable: false, class: 'bit-table-header', value: 'sfjz' })
          }
        } else if (this.ywdy.hddy.llywmc.indexOf("期房") != -1) {
          if (this.versionType.indexOf("延安") != -1) {
            this.headers = [{
              text: "项目名称",
              align: "center",
              sortable: false,
              class: "bit-table-header",
              width: "20%",
              value: "xmmc",
            },
            {
              text: "建筑物名称",
              align: "center",
              sortable: false,
              class: "bit-table-header",
              width: "20%",
              value: "lh",
            },
            {
              text: "坐落",
              align: "center",
              sortable: false,
              class: "bit-table-header",
              width: "30%",
              value: "zl",
            },
            {
              text: "操作",
              align: "center",
              sortable: false,
              class: "bit-table-header",
              width: "20%",
              value: "btns",
            },
            ];
          } else {
            this.headers = [{
              text: "小区/院号",
              align: "center",
              sortable: false,
              class: "bit-table-header",
              width: "20%",
              value: "xq",
            },
            {
              text: "坐落",
              align: "center",
              sortable: false,
              class: "bit-table-header",
              width: "30%",
              value: "zl",
            },
            {
              text: "操作",
              align: "center",
              sortable: false,
              class: "bit-table-header",
              width: "20%",
              value: "btns",
            },
            ];
          }
        }
      }
      //延安 存量房抵押多选
      // if(this.versionType.indexOf('延安')!=-1&&this.ywdy.hddy.hdczqllb==='抵押权'){
      // 	this.showSelect = true;
      // 	this.selectDivShow = true;
      // 	this.headers = this.headers.filter(val=>{return val.value!='btns'})
      if(this.ywdy.hddy.sjywmc.indexOf('现房限制')>=0){
        this.headers = [{
              text: "小区/院号",
              align: "center",
              sortable: false,
              class: "bit-table-header",
              width: "20%",
              value: "xq",
            },
            {
              text: "坐落",
              align: "center",
              sortable: false,
              class: "bit-table-header",
              width: "30%",
              value: "zl",
            },
            {
              text: "操作",
              align: "center",
              sortable: false,
              class: "bit-table-header",
              width: "20%",
              value: "btns",
            },
            ];
        this.showSelect = true;
      }
      if( this.ywdy.hddy.hdczqllb == "抵押权" &&
          this.ywdy.hddy.llywmc.indexOf("注销") != -1&&this.ywdy.hddy.llywmc!="不动产在建工程抵押注销"||(this.ywxh&&this.ywxh=='92300')){
              this.headers = [
              {text: "权利人",align: "center",sortable: false,class: "bit-table-header",value: "grqch",},
              {text: "坐落",align: "center",sortable: false,class: "bit-table-header",value: "zl",},
              {text: "是否已查封",align: "center",sortable: false,class: "bit-table-header",value: "sfcf",},
              {text: "是否已抵押",align: "center",sortable: false,class: "bit-table-header",value: "sfdy",},
              {text: "是否已落宗",align: "center",sortable: false,class: "bit-table-header",value: "hdjdydm",},
              {text: "规划用途",align: "center",sortable: false,class: "bit-table-header",value: "ghyt",},
              {text: "操作",align: "center",sortable: false,class: "bit-table-header",width: "20%",value: "btns",},
            ];
            if(this.versionType.indexOf('铜陵')>=0){
              this.headers.splice(5, 0, { text: '是否已居住', align: 'center', sortable: false, class: 'bit-table-header', value: 'sfjz' })
            }
      }
      if(this.ywdy.hddy.sjywmc.indexOf('国有建设用地抵押权转移登记')>=0||this.ywdy.hddy.sjywmc.indexOf('首次登记')>=0||this.ywdy.hddy.sjywmc.indexOf('不动产在建工程抵押注销')>=0){
        if(this.ywxh=='81055'||this.ywxh=='82055'){
          this.headers = [
            {
              text: "坐落",
              align: "center",
              sortable: false,
              class: "bit-table-header",
              width: "30%",
              value: "zl",
            },
            {
              text: "操作",
              align: "center",
              sortable: false,
              class: "bit-table-header",
              width: "25%",
              value: "btns",
            },
            ];
        }else{
            this.headers = [{
                text: "幢",
                align: "center",
                sortable: false,
                class: "bit-table-header",
                width: "25%",
                value: "lh",
              },
              {
                text: "坐落",
                align: "center",
                sortable: false,
                class: "bit-table-header",
                width: "30%",
                value: "zl",
              },
              {
                text: "操作",
                align: "center",
                sortable: false,
                class: "bit-table-header",
                width: "25%",
                value: "btns",
              },
              ];
          this.showSelect = true;
        }
      }
      // }
      if (
        this.ywdy.hddy.sjywmc == "期房限制备案新建" 
      ) {
        this.showSelect = true;
      }
      if (this.ywdy.hddy.sjywmc.indexOf("在建工程抵押")>=0||(this.versionType.indexOf('铜陵') != -1&&this.ywdy.hddy.sjywmc.indexOf('期房买卖') != -1)) {
        this.showSelect = true;
      }
      if(this.versionType.indexOf('铜陵') != -1&&this.ywdy.hddy.sjywmc.indexOf('期房买卖') != -1){
        this.showSelectMs=false
      }
    },
    //根据ywxh获取业务定义
    async getYwdyFn(callback) {
      await this.$api.getYwdy({
        ywmcxh: this.ywxh
      }).then(async (res) => {
        this.ywdy = res;
        if (this.ywdy.ywxl.length == 0) {
          this.ywdy.ywxl.push(this.ywdy.hddy);
        }
        if (this.ywdy.hddy.llywmc.indexOf("现房") != -1) {
          this.selectDivShow = true;
        }
        if (
          this.$bitconfig.showCLFMULTIPLE() &&
          this.ywdy.hddy.llywmc.indexOf("存量房") != -1
        ) {
          this.multipleModel = true;
        }
        if (callback) {
          callback();
        }
      });
    },
    //2022-3-16 获取存量房合同注销数据
    async getListDataFn1() {
      console.log(this.grInfo);
      let searchObj = {
        userName: this.searchData.grqch,
        id: this.searchData.zjhm,
        houseId: this.searchData.hdjdydm,
      };
      let url;
      url = "/query/deregister/contract";
      await this.$http
        .post(
          url, {
          ...searchObj,
          zl: searchObj.fwzl,
          ywxh: this.ywxh,
          houseType: "存量房",
          ...this.pageData,
          ...{
            dqdwlb: this.grInfo.dqdwlb,
            llywmc: this.ywdy.hddy.llywmc
          },
        }, {
          bitload: false
        }
        )
        .then(async (res) => {
          if (res.data.length == 0) {
            this.$confirm("未查询到不动产信息,无法申请此业务!", [{
              text: "知道了",
            },]);
          } else {
            this.listData = res.data.filter((val) => {
              val.uuid = this.$bit.uuid();
              return val;
            });
          }
          this.listLoad = false;
          this.isLoad = false;
          await this.$loading.hide();
        });
    },
    //存量房获取数据
    async getListDataCLFFn(searchObj, connect) {
      let url;
      if (
        this.ywdy.hddy.hdczqllb == "抵押权" &&
        this.ywdy.hddy.llywmc.indexOf("注销") != -1
      ) {
        url = "/zxyw/business/dyzx/list";
      } else {
        url = "/v2/business/bdc/house/list";
      }
      await this.$http
        .post(
          url, {
          ...searchObj,
          zl: searchObj.fwzl,
          ywxh: this.ywxh,
          ...this.pageData,
          houseType: "存量房",
          ...{
            dqdwlb: this.grInfo.dqdwlb,
            llywmc: this.ywdy.hddy.llywmc
          },
        }, {
          bitload: false
        }
        )
        .then(async (res) => {
          if (connect === true) {
            this.listData = [
              ...this.listData,
              ...res.filter((val) => {
                val.uuid = this.$bit.uuid();
                return val;
              }),
            ];
          } else {
            this.listData = res.filter((val) => {
              val.uuid = this.$bit.uuid();
              return val;
            });
          }
          this.isLoad = false;
          this.listLoad = false;
          await this.$loading.hide();
        });
    },
    //期房获取数据
    async getListDataQFFn(searchObj, connect) {
      if(this.versionType.indexOf('铜陵') != -1 &&this.ywxh&&(this.ywxh=='15851'||this.ywxh=='92300')){
        //铜陵期房预抵押
        await this.$http.post('/spqf/business/house/list',{
          ...searchObj,
          zl: searchObj.fwzl,
          ywxh: this.ywxh,
          ...this.pageData,
          houseType: "",
          ...{
            dqdwlb: this.grInfo.dqdwlb,
            llywmc: this.ywdy.hddy.llywmc
          },
        },{
          bitload: false
        }).then(async res=>{
          console.log(res)
          if (connect === true) {
            this.listData = [
              ...this.listData,
              ...res.filter((val) => {
                val.uuid = this.$bit.uuid();
                return val;
              }),
            ];
          } else {
            this.listData = res.filter((val) => {
              val.uuid = this.$bit.uuid();
              return val;
            });
          }
          console.log(5666855,this.listData)
          this.isLoad = false;
          this.listLoad = false;
          await this.$loading.hide();
        })
      }else if(this.versionType.indexOf('铜陵') != -1 &&this.ywxh&&(this.ywxh=='81055'||this.ywxh=='82055')){
        //铜陵土地出让
        await this.$http.post('/businesslpb/gytdsyqscdj',{
          zl:'',
					zddm:this.searchData.zddm,
					grqch:this.searchData.grqch,
					zjhm:this.searchData.zjhm
				},{bitload:false}).then(async res=>{
          this.jsscdj = res 
          this.gytdcrData=res
          let arr=[]
          arr.push(res.jd_f)
					this.listData = arr.filter(val=>{
						val.uuid = this.$bit.uuid();
						return val
					});
					this.listLoad = false;
					this.isLoad = false;
					await this.$loading.hide();
				})
      }
      else{
        let url;
        if (
			  this.ywdy.hddy.hdczqllb == "抵押权" &&
			  this.ywdy.hddy.llywmc.indexOf("注销") != -1&& this.ywdy.hddy.sjywmc!='不动产在建工程抵押注销'
			) {
			  url = "/zxyw/business/dyzx/list";
			} else {
			  url = "/businesslpb/getLpbZh1";
			}
      await this.$http
        .post(
          url, {
          ...searchObj,
          zl: searchObj.fwzl,
          xmmc: this.xmmc,
          ywxh: this.ywxh,
          ...this.pageData,
          ...{
            dqdwlb: this.grInfo.dqdwlb,
            llywmc: this.ywdy.hddy.llywmc,
            sjywmc: this.ywdy.hddy.sjywmc,
          },
        }, {
          bitload: false
        }
        )
        .then(async (res) => {
          if (
            this.ywdy.hddy.hdczqllb == "抵押权" &&
            this.ywdy.hddy.llywmc.indexOf("注销") != -1&& this.ywdy.hddy.sjywmc!='不动产在建工程抵押注销'
          ){
            this.listData = res.filter((val) => {
              val.uuid = this.$bit.uuid();
              return val;
            });
          }
          else if (connect == true) {
            this.listData = [
              ...this.listData,
              ...res.zh1.filter((val) => {
                val.uuid = this.$bit.uuid();
                return val;
              }),
            ];
          } else {
            this.listData = res.zh1.filter((val) => {
              val.uuid = this.$bit.uuid();
              return val;
            });
            this.isLoad = false;
          }
          await this.$loading.hide();
          this.listLoad = false;
        });
      }
    },
    //现房获取数据
    async getListDataXFFn(searchObj, connect) {
      if(this.versionType.indexOf('铜陵') != -1 &&this.ywxh&&this.ywxh=='17011'){
        //铜陵现房预抵押
        await this.$http.post('/spqf/business/house/list',{
          ...searchObj,
          zl: searchObj.fwzl,
          ywxh: this.ywxh,
          ...this.pageData,
          houseType: "",
          ...{
            dqdwlb: this.grInfo.dqdwlb,
            llywmc: this.ywdy.hddy.llywmc
          },
        },{
          bitload: false
        }).then(async res=>{
          console.log(res)
          if (connect === true) {
            this.listData = [
              ...this.listData,
              ...res.filter((val) => {
                val.uuid = this.$bit.uuid();
                return val;
              }),
            ];
          } else {
            this.listData = res.filter((val) => {
              val.uuid = this.$bit.uuid();
              return val;
            });
          }
          this.isLoad = false;
          this.listLoad = false;
          await this.$loading.hide();
        })
      }else{
      let url, dqdwlb;
      url = "/spxf/business/house/list";
      if (this.versionType.indexOf("延安") != -1 && this.jfjfz) {
        url = "/v1/business/getJfjfzList";
      }
      
      if (
			  this.ywdy.hddy.hdczqllb == "抵押权" &&
			  this.ywdy.hddy.llywmc.indexOf("注销") != -1
			) {
			  url = "/zxyw/business/dyzx/list";
			} else {
			  url = "/spxf/business/house/list";
			}

      if(this.ywdy.hddy.sjywmc.indexOf('现房限制')>=0){
        console.log('1111')
        url = "/businesslpb/getLpbZh1";
      }
	
      await this.$http
        .post(
          url, {
          zl: searchObj.fwzl,
          ywxh: this.ywxh,
          ...searchObj,
          ...this.pageData,
          ...{
            dqdwlb: this.grInfo.dqdwlb,
            llywmc: this.ywdy.hddy.llywmc,
            sjywmc: this.ywdy.hddy.sjywmc,
          },
        }, {
          bitload: false
        }
        )
        .then(async (res) => {
          console.log(connect)
          if(this.ywdy.hddy.sjywmc.indexOf('现房限制')>=0){
            if(connect == true){
              this.listData = [
                ...this.listData,
                ...res.zh1.filter((val) => {
                  val.uuid = this.$bit.uuid();
                  return val;
                }),
              ];
            }else{
              this.listData = [
                ...res.zh1.filter((val) => {
                  val.uuid = this.$bit.uuid();
                  return val;
                }),
              ];
            }
         
          }
          else if (connect == true) {
            this.listData = [
              ...this.listData,
              ...res.filter((val) => {
                val.uuid = this.$bit.uuid();
                return val;
              }),
            ];
            console.log(this.listData);
          } else {
            this.listData = res.filter((val) => {
              val.uuid = this.$bit.uuid();
              return val;
            });
            this.isLoad = false;
          }
          await this.$loading.hide();
          this.listLoad = false;
        });
      }
    },
    //搜索
    async searchFn(item) {
      this.dwlistDialog = false;
      this.searchData.grqch = item.grqch;
      this.searchData.zjhm = item.zjhm;
      this.pageData.currPageNo = 1;
      await this.$loading.show();
      if (this.ywdy.hddy.llywmc.indexOf("存量房") != -1) {
        if (
          (this.versionType.indexOf("延安") != -1 ||
            this.versionType.indexOf("宝鸡") != -1) &&
          this.grInfo.dwinfo.dwlb == "银行"
        ) {
          if (!this.searchData.xzqhdm) {
            await this.$message.warning("请选择区划!");
            return false;
          }
        }
        await this.getListDataCLFFn(this.searchData);
      } else if (this.ywdy.hddy.llywmc.indexOf("期房") != -1||this.ywxh=='92300') {
        await this.getListDataQFFn(this.searchData);
      } else if (this.ywdy.hddy.llywmc.indexOf("现房") != -1) {
        await this.getListDataXFFn(this.searchData);
      }
    },
    //搜索1
    //1.输入全称 证件号码
    //2.实名认证
    //3.查询单位
    //4.选择身份以人查房
    async searchFn1() {
      this.$setSearch("list_staff", this.searchData);
      if (
        this.versionType.indexOf("铜陵") != -1 &&
        this.ywdy.hddy.llywmc.indexOf("期房") == -1
      ) {
        let params = {
          name: "cardOCR", //只读取身份证返回 cardbitKycFn读取身份证以后人脸核身才返回 bankcardOCR 读取银行卡信息signbitKycFn
          uuid: this.$bit.uuid(),
        };
        await this.externalDevices.cardOCR(params).then(async (res) => {
          console.log(res);
          this.searchData.grqch = res.value.grqch;
          this.searchData.zjhm = res.value.zjhm;
          this.ydgr_dz = res.value.dz;
          if (
            this.searchData.hdjdydm ||
            this.searchData.djywzmzshm ||
            this.searchData.fwzl
          ) {
            await this.getDwListByZjhmFn(this.searchData);
          } else {
            this.searchData.ywxh = this.ywxh;
            let nparams = {
              name: "tlys", //隐私保护所需参数 name=tlys  uuid gr:{grqch: zjhm:}
              uuid: this.$bit.uuid(),
              gr: this.searchData,
            };
            await this.externalDevices.tlys(nparams).then(async (res) => {
              this.listData.push(res.value.item);
            });
          }
        });
      } else {
        let params = {
          name: "cardOCR", //只读取身份证返回 cardbitKycFn读取身份证以后人脸核身才返回 bankcardOCR 读取银行卡信息signbitKycFn
          uuid: this.$bit.uuid(),
        };
        await this.externalDevices.cardOCR(params).then(async (res) => {
          this.searchData.grqch = res.value.grqch;
          this.searchData.zjhm = res.value.zjhm;
          this.ydgr_dz = res.value.dz;
          if (this.ywdy.hddy.llywmc.indexOf("存量房") != -1) {
            if (
              (this.versionType.indexOf("延安") != -1 ||
                this.versionType.indexOf("宝鸡") != -1) &&
              this.grInfo.dwinfo.dwlb == "银行"
            ) {
              if (!this.searchData.xzqhdm) {
                await this.$message.warning("请选择区划!");
                return false;
              }
            }
          }
          await this.getDwListByZjhmFn(this.searchData);
        });
      }
    },
    //搜索2
    async searchFn2() {
      this.$setSearch("list_staff", this.searchData);
      if (
        this.versionType.indexOf("宝鸡") != -1 &&
        !this.$bit.bitRulesValidateFn([{
          val: this.searchData.grqch,
          text: "全称",
          rules: this.formRules.nullableAndMaxLength(100),
        },
        {
          val: this.searchData.zjhm,
          text: "证件号码",
          rules: this.formRules.nullableAndMaxLength(50),
        },
        {
          val: this.searchData.hdjdydm,
          text: "不动产单元号",
          rules: this.formRules.nullableAndMaxLength(28),
        },
        {
          val: this.searchData.djywzmzshm,
          text: "所有权证号",
          rules: this.formRules.nullableAndMaxLength(50),
        },
        {
          val: this.searchData.fwzl,
          text: "坐落",
          rules: this.formRules.nullableAndMaxLength(200),
        },
        ])
      ) {
        await this.$loading.hide();
        return false;
      }
      if (this.jfjfz) {
        if (this.versionType.indexOf("延安") != -1) {
          if (!this.searchData.jyywzmzshm) {
            await this.$message.warning("请输入合同号");
            return false;
          }
          if (!this.searchData.zl) {
            await this.$message.warning("请输入坐落");
            return false;
          }
          if (!this.searchData.zjhm) {
            await this.$message.warning("请输入购房人证件号码");
            return false;
          }
        } else {
          if (!this.searchData.grqch) {
            await this.$message.warning("请输入购房人全称");
            return false;
          }
          if (!this.searchData.zjhm) {
            await this.$message.warning("请输入证件号码");
            return false;
          }
          if(this.versionType.indexOf('宝鸡')<0){
            if (
              !this.searchData.hdjdydm ||
              this.searchData.hdjdydm.length != 28
            ) {
              await this.$message.warning("请输入28位不动产单元号");
              return false;
            }
          }
        }
        await this.$loading.show();
        this.pageData.currPageNo = 1;
        this.getListDataXFFn(this.searchData);
        return false;
      }
      if (this.ywdy.hddy.llywmc.indexOf("存量房") != -1) {
        if(this.versionType.indexOf("宝鸡") != -1&& this.grInfo.dwinfo.dwlb == "银行"&&this.ywxh == 16206){
          if (!this.searchData.jyywzmzshm) {
            await this.$message.warning("请输入查封来文字号!");
            return false;
          }
        }
        if (
          (this.versionType.indexOf("延安") != -1 ||
            this.versionType.indexOf("宝鸡") != -1) &&
          this.grInfo.dwinfo.dwlb == "银行"
        ) {
          if (!this.searchData.xzqhdm) {
            await this.$message.warning("请选择区划!");
            return false;
          }
        }
      }
      if (this.ywdy.hddy.llywmc.indexOf("存量房") != -1) {
        if (
           this.versionType.indexOf('铜陵') != -1 &&
          this.grInfo.dwinfo.dwlb == '银行' &&
          this.ywxh == '16076'
        ) {
          if (!this.searchData.dyzmh) {
            await this.$message.warning("请输入抵押证明号!");
            return false;
          }
        }
      }
      if (!this.searchData.grqch || !this.searchData.zjhm) {
        await this.$message.warning("请输入要查询的全称和证件号码!");
        return false;
      }
      if (
        this.versionType.indexOf("铜陵") != -1 &&
        this.grInfo.dwinfo.dwlb == "银行" &&
        this.ywxh == "17554"
      ) {
        if (!this.searchData.fwzl) {
          await this.$message.warning("请输入要查询的不动产坐落!");
          return false;
        }
      }
      /*2022-3-16
      存量房买卖合同注销 住建通过姓名 身份证号 不动产单元号搜索业务进行操作
      */
      if (this.ywdy.hddy.sjywmc == "存量房买卖合同注销") {
        this.pageData.currPageNo = 1;
        await this.getListDataFn1();
        return;
      }
      await this.getDwListByZjhmFn(this.searchData);
      /*铜陵 2021-11-29
      花主任需求:大厅窗口和银行端使用一体化平台，二手买卖和抵押业务界面上使用申请人名字和身份证号查出所有房屋信息，
      对个人信息存在泄漏的风险；应该增加条件查询申请人要办理的房屋进行申请，而不是查出所有房屋信息
      */
      // if (this.versionType.indexOf('铜陵') != -1 && this.ywdy.hddy.llywmc.indexOf('期房') == -1) {
      //   if (this.searchData.hdjdydm || this.searchData.djywzmzshm || this.searchData.fwzl) {
      //     //精确查找 不用传值给iPad
      //     await this.getDwListByZjhmFn(this.searchData);
      //   } else {
      //     /*调用websocket传递个人信息*/
      //     this.searchData.ywxh = this.ywxh
      //     let params = {
      //       name: 'tlys',//隐私保护所需参数 name=tlys  uuid gr:{grqch: zjhm:}
      //       uuid: this.$bit.uuid(),
      //       gr: this.searchData
      //     }
      //     await this.externalDevices.tlys(params).then(async res => {
      //       this.listData.push(res.value.item)
      //     })
      //   }
      // } else {
      //   await this.getDwListByZjhmFn(this.searchData);
      // }
    },
    //搜索3
    async searchFn3() {
      this.$setSearch("list_staff", this.searchData);
      if (!this.searchData.keyWord) {
        await this.$message.warning(
          "请输入查询关键词:全称、证件号码、项目名称"
        );
        return false;
      }
      await this.getDwListByESFn(this.searchData.keyWord);
    },
    //搜索4
    async searchFn4() {
      this.$setSearch("list_staff", this.searchData);
      if (!this.searchData.grqch || !this.searchData.zjhm) {
        await this.$message.warning("请输入要查询的全称和证件号码!");
        return false;
      }
      if (!this.searchData.hdjdydm && !this.searchData.jyywzmhm) {
        await this.$message.warning("不动产单元号或备案号必填一项!");
        return false;
      }
      //数据来源
      if(this.versionType.indexOf('铜陵') != -1){
        this.searchData.sjly='bdclp'
        if(!this.searchData.hdjdydm){
          this.searchData.hdjdydm=''
        }
        if(!this.searchData.jyywzmhm){
          this.searchData.jyywzmhm=''
        }
      }
      await this.searchFn(this.searchData);
    },
		//搜索5
		async searchFn5() {
		  this.$setSearch("list_staff", this.searchData);
		  if (!this.searchData.grqch || !this.searchData.zjhm) {
		    await this.$message.warning("请输入要查询的单位全称和证件号码!");
		    return false;
		  }
			this.dwlistDialog = false;
			this.pageData.currPageNo = 1;
			await this.$loading.show();
		  await this.getListDataCLFFn(this.searchData);
		},
    async searchFn6(){
      this.$setSearch("list_staff", this.searchData);
      if (!this.searchData.grqch || !this.searchData.zjhm) {
        this.$message.warning("请输入要查询的全称和证件号码!");
        return false;
      }
      if(this.searchData.hdjdydm||this.versionType.indexOf('铜陵')>=0){
        if(!this.searchData.sjywmc){
            this.searchData.sjywmc=this.ywdy.hddy.sjywmc
        }
        await this.getDwListByZjhmFn(this.searchData);
      }else{
        this.$message.warning("请输入不动产单元号!");
      }
    },
    async searchFn_scdj(){
      this.$setSearch("list_staff", this.searchData);
      if (!this.searchData.grqch || !this.searchData.zjhm) {
        await this.$message.warning("请输入要查询的全称和证件号码!");
        return false;
      }
      if(!this.searchData.zddm){
        await this.$message.warning("请输入要查询的宗地代码!");
        return false;
      }
      await this.getListDataQFFn(this.searchData);
    },
    async searchFn_zjgcdyzx(){
      this.$setSearch("list_staff", this.searchData);
      if (!this.searchData.grqch || !this.searchData.zjhm) {
        await this.$message.warning("请输入要查询的全称和证件号码!");
        return false;
      }
      if(!this.searchData.djywzmzshm){
        await this.$message.warning("请输入要查询的不动产证明号!");
        return false;
      }
      await this.getListDataQFFn(this.searchData);
    },
    ydyzx(item){
      console.log('1111')
     this.createDYZXYWFn(item)
    },
    gytdsyqscdj(){
      this.$loading.show();
      let yzData = {};
      yzData.ywxh = this.ywxh;
      yzData.hd = {};
      yzData.hd.ywxlxh = 81050;
      if(this.ywxh=='82055'){
        yzData.yd_f = this.jsscdj.jd_f
        yzData.yd_gr = this.jsscdj.jd_gr
        //复制用户类型
        let Jd_gr_ql = []
        yzData.yd_gr.forEach(item=>{
          let syq_gr ={...item}
          syq_gr.grlb = '出让方' 
          syq_gr.qllb = '所有权' 
          syq_gr.js = '出让方' 
          syq_gr.grlb = '开发企业'
          syq_gr.dwlb = '开发企业'

          let dyq_gr ={...item}
          dyq_gr.grlb = '出让方' 
          dyq_gr.qllb = '抵押权人' 
          dyq_gr.js = '抵押权人' 
          dyq_gr.grlb = '抵押权人'
          dyq_gr.dwlb = '抵押权人'
           dyq_gr.grlb = '开发企业'
          dyq_gr.dwlb = '开发企业'

          let xzq_gr ={...item}
          xzq_gr.grlb = '限制方' 
          xzq_gr.qllb = '限制权' 
          xzq_gr.js = '被限制方'
          xzq_gr.grlb = '开发企业'
          xzq_gr.dwlb = '开发企业'

          let yyq_gr ={...item}
          yyq_gr.grlb = '承租方' 
          yyq_gr.qllb = '用益权' 
          yyq_gr.js = '出租方' 
           yyq_gr.grlb = '开发企业'
          yyq_gr.dwlb = '开发企业'
          Jd_gr_ql.push(syq_gr)
          Jd_gr_ql.push(dyq_gr)
          Jd_gr_ql.push(xzq_gr)
          Jd_gr_ql.push(yyq_gr)
        })
        yzData.yd_gr = [...Jd_gr_ql]
        yzData.yd_ql = this.jsscdj.jd_ql
        yzData.yd_ql.syq.forEach(item=>{
          item.grlb = '出让方'
          item.js = "出让方"
        })
         yzData.yd_ql.xzq.forEach(item=>{
          item.grlb = '出让方'
          item.js = "被限制方"
        })
         yzData.yd_ql.dyq.forEach(item=>{
          item.grlb = '出让方'
          item.js = "抵押人"
        })
         yzData.yd_ql.yyq.forEach(item=>{
          item.grlb = '出让方'
          item.js = "出租方"
        })
      }else{
        yzData.jd_f = this.jsscdj.jd_f
        yzData.jd_gr = this.jsscdj.jd_gr
        yzData.jd_gr.forEach(item=>{
          item.grlb = '出让方'
          item.dwlb = this.grInfo.dwinfo.dwlb
        })
        yzData.jd_ql = this.jsscdj.jd_ql
      }
      
      this.$api.saveData(yzData).then(async (res) => {
          await this.$loading.hide();
          await this.$message.success("业务创建成功!");
          if(this.ywxh=='82055'){
            await this.$bit.router.replace("/detail_staff", {
              ywbh: res,
              ywxh: this.ywxh,
            });
            return
          }
          await this.$bit.router.replace("/detail_scdj", {
            ywbh: res,
            ywxh: this.ywxh,
          });
        });
    },
    //申请业务
    async goApplyFn(item) {
      console.log(item)
      //2022-3-16 存量房买卖合同注销申请
      if (this.ywdy.hddy.sjywmc == "存量房买卖合同注销") {
        this.$loading.show();
        let obj = item;
        this.wqzhuxiao(obj);
        return false;
      }
      let yzData = {};
      yzData.ywxh = this.ywxh;
      yzData.fwxx = [{
        ...item,
      },];
     
      if (this.versionType.indexOf("连云港") != -1) {
        if (!item.hdjdydm || item.hdjdydm.length != 28) {
          await this.$confirm(`该房产尚未落宗,请先点击在线匹配前去落宗!`, [{
            text: "知道了"
          },]);
          return false;
        }
      }
      if (this.ywdy.hddy.sjywmc.indexOf("限制") <0 && item.sfcf == '是'){
        this.$loading.hide()
        this.$message.error('房屋存在限制,无法申请业务!')
        return false

      }
      if (this.ywdy.hddy.sjywmc.indexOf("抵押") != -1 && item.sfdy == '是') {
        this.$confirm('该房屋有抵押，请确认是否继续办理业务？', [
          {
            text: '取消', onPress: async () => {

            }
          },
          {
            text: '确定', onPress: async () => {
              //判断能否做业务
              if (item.infoComplete && item.infoComplete == true) {
                if (this.ywdy.hddy.sjywmc.indexOf("抵(买卖)") != -1) {
                  item.sfcjdyyw = "是";
                }
                await this.$http
                  .post("/v2/business/validateCanDone", yzData)
                  .then(async (res) => {
                    if (this.jfjfz) {
                      await this.$loading.show();
                      this.selected = [item];
                      await this.jfjfzCreateYWBBHFn();
                    }else if (this.ywdy.hddy.sjywmc == "存量房抵押注销"||this.ywdy.hddy.sjywmc == "存量房抵押更正") {
                      await this.createDYZXYWFn(item);
                    } else if (this.$route.query.ywxlxh) {
                      this.$bit.router.push(
                        `/applyzy_staff?ywxlxh=${this.$route.query.ywxlxh}`, {
                        ywxh: this.ywxh,
                        ...this.searchData,
                        houseArr: [item],
                        ydgr_dz: this.ydgr_dz,
                      },
                        true
                      );
                    } else {
                      this.$bit.router.push(
                        "/applyzy_staff", {
                        ywxh: this.ywxh,
                        ...this.searchData,
                        houseArr: [item],
                        ydgr_dz: this.ydgr_dz,
                      },
                        true
                      );
                    }
                  });
              } else {
                await this.$confirm(`${item.infoCompleteTips}`, [{
                  text: "知道了"
                }]);
              }
            }
          },
        ])
      } else {
        console.log('1111')
        if(this.$route.query.type=='lhr'){
          this.$bit.router.push(`/file_search_apply?ywdyxh=${this.$route.query.lhrxh}`,{
            ...this.searchData,
            houseArr: [item],
          },true)
        }else{
            //判断能否做业务
        if (item.infoComplete && item.infoComplete == true) {
          if (this.ywdy.hddy.sjywmc.indexOf("抵(买卖)") != -1) {
            item.sfcjdyyw = "是";
          }
          await this.$http
            .post("/v2/business/validateCanDone", yzData)
            .then(async (res) => {
              if (this.jfjfz) {
                await this.$loading.show();
                this.selected = [item];
                await this.jfjfzCreateYWBBHFn();
              } else if (this.ywdy.hddy.sjywmc == "存量房房源核验"||this.ywdy.hddy.sjywmc == "产权更正登记"){
                await this.createfyhy(item)
              }  else if (this.ywdy.hddy.sjywmc == "存量房抵押注销"||this.ywdy.hddy.sjywmc == "存量房抵押更正") {
                await this.createDYZXYWFn(item);
              } else if (this.$route.query.ywxlxh) {
                this.$bit.router.push(
                  `/applyzy_staff?ywxlxh=${this.$route.query.ywxlxh}`, {
                  ywxh: this.ywxh,
                  ...this.searchData,
                  houseArr: [item],
                  ydgr_dz: this.ydgr_dz,
                },
                  true
                );
              } else {
                  this.$bit.router.push(
                    "/applyzy_staff", {
                    ywxh: this.ywxh,
                    ...this.searchData,
                    houseArr: [item],
                    ydgr_dz: this.ydgr_dz,
                  },
                    true
                  );
                
              }
            });
        } else {
          await this.$confirm(`${item.infoCompleteTips}`, [{
            text: "知道了"
          }]);
        }
        }
      }
    },
    //申请多套
    async goApplyFn1() {
      //20220817 多套房屋 不区分规划用途
      if (this.multipleModel) {
        console.log(this.selected);
        if (this.selected.length > 0) {
          await this.$loading.show();
          let yzData = {};
          yzData.ywxh = this.ywxh;
          yzData.fwxx = [...this.selected];
          await this.$http
            .post("/v2/business/validateCanDone", yzData, {
              bitload: false
            })
            .then(async (response) => {
              let indexModulesData = {};
              //获取每个房子的七大段 应校验权利人是否一致~
              await this.$http
                .all(this.postArrFn(this.selected))
                .then(async (res) => {
                  let djywzmzshmobj = {}
                  if(this.ywdy.hddy.sjywmc == '存量房抵押注销'){
                    res.forEach(obj=>{
                      djywzmzshmobj[obj.yd_f.zhlist[0].hlist[0].hdjdydm] = obj.yd_ql.syq[0].djywzmzshm
                    })
                  }
                  indexModulesData = await this.$bit.mergeModulesDataFn(res);
                  if (this.$route.query.ywxlxh) {
                    indexModulesData.hd.ywxlxh = this.$route.query.ywxlxh;
                    indexModulesData.hd.ywxlxhAbled = false;
                  } else {
                    indexModulesData.hd.ywxlxh = this.ywdy.ywxl[0].ywdyxh;
                  }
                  if (this.sjly) {
                    indexModulesData.hd.sjly = this.$route.query.sjly;
                  }
                  if (this.ywdy.hddy.sjywmc.indexOf("抵(买卖)") != -1) {
                    indexModulesData.sfcjdyyw = "是";
                  }
                  
                  //获取联系信息
                  await this.$bit
                    .getLxxxFn(indexModulesData, this.ywdy.hddy)
                    .then(async (resModulesData) => {
                      indexModulesData = resModulesData;
                      //抵押注销需要修改权利信息
                      if(this.ywdy.hddy.sjywmc == '存量房抵押注销'){
                        let yd_ql_dyq = []
                        let yd_ql_syq = []
                        indexModulesData.yd_f.zhlist.forEach(zh=>{
                          zh.hlist.forEach(h=>{
                            indexModulesData.yd_ql.dyq.forEach(ql=>{
                              let newql = JSON.parse(JSON.stringify(ql))
                              newql.hdjdydm = h.hdjdydm
                              newql.djywzmzshm = djywzmzshmobj[h.hdjdydm]
                              yd_ql_dyq.push(newql)
                            })
                            indexModulesData.yd_ql.syq.forEach(ql=>{
                              let newql = JSON.parse(JSON.stringify(ql))
                              newql.hdjdydm = h.hdjdydm
                              newql.djywzmzshm = djywzmzshmobj[h.hdjdydm]
                              yd_ql_syq.push(newql)
                            })
                          })
                        })
                        indexModulesData.yd_ql.dyq = yd_ql_dyq
                        indexModulesData.yd_ql.syq = yd_ql_syq
                      }
                    
                      //添加代理人……
                      //初始化快递信息
                      indexModulesData = this.$bit.initKDXXFn(indexModulesData);
                      //获取房屋信息之后先保存一次,即先生成业务编号
                      //await this.$loading.hide();
                      console.log("初次保存的数据:", indexModulesData);
                      await this.$bit
                        .saveFn(indexModulesData, this.ywdy.hddy, this.ywxh, "")
                        .then(async (res1) => {
                          await this.$loading.hide();
                          await this.$message.success("业务生成成功!");
                          await this.$bit.router.push("/detail_staff", {
                            ywbh: res1,
                            ywxh: this.ywxh,
                          });
                        });
                    });
                });
            });
        } else {
          await this.$message.warning(`请选择不动产!`);
        }
      } else {
        console.log(this.selected);
        //判断：（选择长度大于1时）
        //1. 有且只有一个是住宅 其他的为车库或则车位
        //2.排序，将住宅放在第一个 以确保申请时，生成的业务编号第一个是住宅的，后续车库/车位的关联业务编号是住宅的，
        //即车库挂在住宅上
        if (
          this.versionType.indexOf("延安") != -1 &&
          this.ywdy.hddy.hdczqllb === "抵押权"
        ) {
          await this.dyCreateYWBBHFn();
          return false;
        }
        if (this.selected.length > 1) {
          let iszz = false;
          let zzNo = 0;
          let hasQT = false;
          this.selected.forEach((val) => {
            if (val.ghyt && val.ghyt.indexOf("住宅") != -1) {
              iszz = true;
              zzNo++;
            } else if (
              (val.ghyt &&
                val.ghyt.indexOf("车库") == -1 &&
                val.ghyt.indexOf("车位") == -1) ||
              !val.ghyt
            ) {
              hasQT = true;
            }
          });

          if (!iszz) {
            await this.$confirm(`请选择一套住宅!`, [{
              text: "知道了"
            }]);
            return false;
          }
          if (zzNo != 1) {
            await this.$confirm(`只能有一套住宅!`, [{
              text: "知道了"
            }]);
            return false;
          }
          if (hasQT) {
            await this.$confirm(`只能选择住宅和车库(或车位)!`, [{
              text: "知道了"
            },]);
            return false;
          }
          this.selected.sort((a) => {
            if (a.ghyt.indexOf("住宅") != -1) {
              return -1;
            } else {
              return 1;
            }
          });
        }
        //判断能否出售
        if (this.selected.length > 0) {
          let canNext = true;
          let tipTxt = "";
          this.selected.forEach((val, index) => {
            if (!val.infoComplete || val.infoComplete != true) {
              canNext = false;
              tipTxt = val.infoCompleteTips;
            }
            if (this.ywdy.hddy.sjywmc.indexOf("抵(买卖)") != -1) {
              if (
                !val.sfcjdyyw ||
                (val.sfcjdyyw != "是" && val.sfcjdyyw != "否")
              ) {
                canNext = false;
                tipTxt = "请勾选车位是否抵押!";
              }
            }
            //多套时,权利人必须一致
            if (index > 0) {
              if (this.$bit.isGRFn(val)) {
                if (
                  !(
                    this.$bit.isAequalB(val.grqch, this.selected[0].grqch) &&
                    this.$bit.isAequalB(val.zjlb, this.selected[0].zjlb) &&
                    this.$bit.isAequalB(val.zjhm, this.selected[0].zjhm)
                  )
                ) {
                  canNext = false;
                  tipTxt = "多套不动产的权利人应一致!";
                }
              } else {
                if (!this.$bit.isAequalB(val.grqch, this.selected[0].grqch)) {
                  canNext = false;
                  tipTxt = "多套不动产的权利人应一致!";
                }
              }
            }
          });
          if (canNext) {
            let yzData = {};
            yzData.ywxh = this.ywxh;
            yzData.fwxx = [...this.selected];
            await this.$http
              .post("/v2/business/validateCanDone", yzData)
              .then(async (res) => {
                this.$bit.router.push(
                  "/applyzy_staff", {
                  ywxh: this.ywxh,
                  ...this.searchData,
                  houseArr: this.selected,
                  ydgr_dz: this.ydgr_dz,
                },
                  true
                );
              });
          } else {
            await this.$confirm(`${tipTxt}`, [{
              text: "知道了"
            }]);
          }
        } else {
          await this.$confirm(`请选择不动产!`, [{
            text: "知道了"
          }]);
        }
      }
    },
    //生成请求
    postArrFn(validateArr) {
      let postArr = [];
      validateArr.forEach((h) => {
        let url;
        if (this.ywdy.hddy.llywmc.indexOf("注销") != -1) {
          if (this.ywdy.hddy.hdczqllb == "抵押权") {
            url = "/zxyw/business/dyzx/info";
          } else {
            url = "/zxyw/business/house/info";
          }
        } else {
          url = "/businesslpb/getHouseDetail";
        }
        let data = {
          ...this.paramData,
          ywxh: this.ywxh,
          ...h,
          ...{
            dqdwlb: this.grInfo.dqdwlb,
            llywmc: this.ywdy.hddy.llywmc,
            sjywmc: this.ywdy.hddy.sjywmc,
          },
        };
        postArr.push(this.$http.post(url, data, {
          bitload: false
        }));
      });
      return postArr;
    },
    //楼盘表
    goLPBFn(item) {
      this.$bit.router.push(
        "/louPanBiao", {
        ywxh: this.ywxh,
        ...this.searchData,
        ...item,
        toRouter: "applyzy_staff",
      },
        true
      );
    },
    //住宅+车位是否抵押
    sfcjdyywFn(sfcj, item) {
      item.sfcjdyyw = sfcj;
      return sfcj;
    },
    //根据证件号码查单位列表
    async getDwListByZjhmFn(gr) {
      await this.$http
        .post("/businesszy/getDwListByZjhm", {
          zjhm: gr.zjhm
        })
        .then(async (response) => {
          let res = [];
          response.forEach((val) => {
            res.push({
              dwlb: val.dwlb,
              grqch: val.dwqch ? val.dwqch : val.grqch ? val.grqch : "",
              zjhm: val.dwzjhm ? val.dwzjhm : val.zjhm ? val.zjhm : "",
            });
          });
          let arr = [...res, {
            dwlb: "1",
            grqch: gr.grqch,
            zjhm: gr.zjhm
          }];
          this.dwlistData = this.$bit.objArrayUniqueFn(arr, ["grqch", "zjhm"]);
          console.log(arr, this.dwlistData);
          if (this.dwlistData.length == 1) {
            this.pageData.currPageNo = 1;
            this.searchFn(this.dwlistData[0]);
          } else if (this.dwlistData.length > 1) {
            this.dwlistDialog = true;
          }
        });
    },
    //ES查询单位列表
    async getDwListByESFn(keyWord) {
      await this.$http
        .post("bms/search/queryDwListInEs", {
          dwqchXmmc: keyWord,
          currPageNo: 1,
          pageSize: 10000,
        })
        .then(async (response) => {
          this.xmmc = "";
          if (response && response.rows && response.rows.length > 0) {
            let res = [];
            response.rows.forEach((val) => {
              res.push({
                dwlb: val.dwlb,
                grqch: val.dwqch ? val.dwqch : val.grqch ? val.grqch : "",
                zjhm: val.dwzjhm ? val.dwzjhm : val.zjhm ? val.zjhm : "",
              });
            });
            this.dwlistData = res;
            if (this.dwlistData.length == 1) {
              this.pageData.currPageNo = 1;
              this.searchFn(this.dwlistData[0]);
            } else if (this.dwlistData.length > 1) {
              this.dwlistDialog = true;
            }
          } else {
            //20220406 期房限制备案 查询不到信息时调用‘/businesslpb/getLpbZh1’
            if (this.ywdy.hddy.llywmc.indexOf("期房限制备案") != -1) {
              this.xmmc = keyWord;
              this.pageData.currPageNo = 1;
              await this.getListDataQFFn({
                xmmc: this.xmmc
              },false);
            }else if(this.ywdy.hddy.sjywmc.indexOf("现房限制新建") != -1){
              this.xmmc = keyWord;
              this.pageData.currPageNo = 1;
              await this.getListDataXFFn({
               ...this.searchData
              },false);
            } else {
              await this.$message.warning("未查询到数据,请更换关键词!");
            }
          }
        });
    },
    //按钮判断
    btnTypeFn() {
      this.isLoad = false;
      //动态设置高度
      let timer = setTimeout(() => {
        clearTimeout(timer);
        let tipDivHeight =
          this.$refs.tipDiv && this.$refs.tipDiv.offsetHeight ?
            this.$refs.tipDiv.offsetHeight :
            0;
        let btnHeight =
          this.$refs.btn && this.$refs.btn.$el.offsetHeight ?
            this.$refs.btn.$el.offsetHeight :
            0;
        let searchDivHeight =
          this.$refs.searchDiv && this.$refs.searchDiv.offsetHeight ?
            this.$refs.searchDiv.offsetHeight :
            0;
        let selectDivHeight =
          this.$refs.selectDiv && this.$refs.selectDiv.offsetHeight ?
            this.$refs.selectDiv.offsetHeight :
            0;
        console.log(tipDivHeight, searchDivHeight, selectDivHeight, btnHeight);
        this.$refs.resultRef.style.height = `calc(100% - ${
          btnHeight + tipDivHeight + searchDivHeight + selectDivHeight 
          }px)`;
        this.resultRefH = this.$refs.resultRef.offsetHeight - 100
      }, 0);
      this.$loading.hide();
    },
    //抵押注销生成业务
    async createDYZXYWFn(item) {
      await this.$loading.show();
      let houseArr = [item];
      for (var index = 0; index < houseArr.length; index++) {
        let url;
        let val = houseArr[index];
        let data = {
          ...this.paramData,
          ywxh: this.ywxh,
          ...val,
          ...{
            dqdwlb: this.grInfo.dqdwlb,
            llywmc: this.ywdy.hddy.llywmc
          },
        };
        if (this.ywdy.hddy.llywmc.indexOf("注销") != -1) {
          if (this.ywdy.hddy.hdczqllb == "抵押权") {
            //存量房抵押更正和抵押注销都调用不动产接口来查询数据
            url = "/zxyw/business/dyzx/info";
          } else {
            url = "/zxyw/business/house/info";
          }
        } else {
          url = "/businesslpb/getHouseDetail";
        }
        if(this.ywdy.hddy.sjywmc == "存量房抵押更正"){
          url = "/zxyw/business/dyzx/info";
        }
        await this.$http
          .post(url, data, {
            bitload: false
          })
          .then(async (res) => {
            let indexModulesData = await this.$bit.modulesDataFn(res);
            //注销
            if (this.ywdy.hddy.sjywmc.indexOf("注销") != -1) {
              if (this.$bit.isJDFn(indexModulesData, this.ywdy.hddy) == "是") {
                indexModulesData = await this.$bit.addDLRFn(
                  indexModulesData,
                  this.ywdy.hddy,
                  "jd"
                );
              }
              if (this.$bit.isYDFn(indexModulesData, this.ywdy.hddy) == "是") {
                indexModulesData = await this.$bit.addDLRFn(
                  indexModulesData,
                  this.ywdy.hddy,
                  "yd"
                );
              }
              if (
                indexModulesData.jd_ql &&
                indexModulesData.jd_ql.dyq &&
                indexModulesData.jd_ql.dyq.length > 0
              ) { }
            }
            indexModulesData.ywxh = this.ywxh;
            if (this.sjly) {
              indexModulesData.hd.sjly = this.sjly;
            }
            if (this.$route.query.ywxlxh) {
              indexModulesData.hd.ywxlxh = this.$route.query.ywxlxh;
              indexModulesData.hd.ywxlxhAbled = false;
            } else {
              indexModulesData.hd.ywxlxh = this.ywdy.ywxl[0].ywdyxh;
            }
            indexModulesData.sfcjdyyw = val.sfcjdyyw;
            //获取联系信息
            console.log(111231323, indexModulesData);
            await this.$bit
              .getLxxxFn(indexModulesData, this.ywdy.hddy)
              .then(async (resModulesData) => {
                indexModulesData = resModulesData;
                //初始化快递信息
                indexModulesData = this.$bit.initKDXXFn(indexModulesData);
                //获取房屋信息之后先保存一次,即先生成业务编号
                if (index == 0) {
                  this.modulesData = indexModulesData;
                } else {
                  indexModulesData.glywbh = this.ywbh;
                }
                console.log("初次保存的数据:", indexModulesData);
                await this.$bit
                  .saveFn(indexModulesData, this.ywdy.hddy, this.ywxh, "")
                  .then(async (res1) => {
                    if (index == 0) {
                      this.ywbh = res1;
                    }
                    if (index == houseArr.length - 1) {
                      await this.$loading.hide();
                      await this.$message.success("业务生成成功!");
                      await this.$bit.router.push("/detail_staff", {
                        ywbh: this.ywbh,
                        ywxh: this.ywxh,
                      });
                    }
                  });
              });
          })
          .catch(async (err) => {
            await this.$loading.hide();
          });
      }
    },
    //存量房特殊发起都走这里
    async createfyhy(item){

      
      await this.$loading.show()
      let val = item
      let data = { ywxh: this.ywxh, houseArr: [item], ...val, ...{ dqdwlb: this.grInfo.dqdwlb, llywmc: this.ywdy.hddy.llywmc } }
      await this.$http.post('/businesslpb/getHouseDetail', data, { bitload: false }).then(async res => {
        let indexModulesData = await this.$bit.modulesDataFn(res)
        indexModulesData.ywxh = this.ywxh;
        if (this.sjly) {
          indexModulesData.hd.sjly = this.sjly;
        }
        indexModulesData.hd.ywxlxh = this.ywdy.ywxl[0].ywdyxh;
        indexModulesData.sfcjdyyw = item.sfcjdyyw;
        this.$bit.getLxxxFn(indexModulesData, this.ywdy.hddy).then(async (resModulesData) => {
          indexModulesData = resModulesData;
          indexModulesData = this.$bit.initKDXXFn(indexModulesData);
          indexModulesData.zjr = []
          // indexModulesData.zjr.push(zjrObj);
          if(this.ywdy.hddy.sjywmc.indexOf('产权更正登记')!=-1){
            indexModulesData.jd_f = indexModulesData.yd_f
            indexModulesData.jd_gr = JSON.parse(JSON.stringify( indexModulesData.yd_gr))
            indexModulesData.jd_ql = JSON.parse(JSON.stringify( indexModulesData.yd_ql))
            indexModulesData.jd_gr.forEach(ITEM=>{
              if(item.qllb == '所有权'){
                item.grlb == '受让方'
                item.js = '受让方'
              }
              if(item.qllb == '抵押权'){
                item.grlb == '抵押权人'
                item.js = '受让方'
              }
              if(item.qllb == '限制权'){
                item.grlb == '限制方'
                item.js = '受让方'
              }
              if(item.qllb == '用益权'){
                item.grlb == '承租方'
                item.js = '受让方'
              }
            })
            indexModulesData.jd_ql.syq.forEach(item=>{
              item.js = '受让方'
            })
            indexModulesData.jd_ql.dyq.forEach(item=>{
              item.js = '受让方'
            })
            indexModulesData.jd_ql.xzq.forEach(item=>{
              item.js = '受让方'
            })
            indexModulesData.jd_ql.yyq.forEach(item=>{
              item.js = '受让方'
            })
          } 
          let ywbh = await this.$bit.saveFn(indexModulesData, this.ywdy.hddy, this.ywxh, '')
          if(this.ywdy.hddy.sjywmc == '存量房房源核验'){
            this.$router.replace(`detail_ydfyfb?ywbh=${ywbh}&ywxh=${this.ywxh}`)
            return false
          }
          if(this.ywdy.hddy.sjywmc == '产权更正登记'){
            this.$router.replace(`detail_cqgz?ywbh=${ywbh}&ywxh=${this.ywxh}`)
            return false
          }
          this.$router.replace(`fwmm_xq?ywbh=${ywbh}&ywxh=${this.ywxh}`)
        })
      })
    },
    async wqzhuxiao(item) {
      this.$loading.show();
      //查询是否已经发起了注销业务
      let zxjy = await this.$http.get(
        "/validate/validate/repeat/cancel?ywbh=" + item.ywbh
      );
      if (zxjy && !zxjy.isPass) {
        this.$message.error(`存在在办或办结的注销业务:${zxjy.mesg}`);
        return false;
      }
      //判断北海是否过户
      if (this.versionType.indexOf("北海") >= 0) {
        let dengbu = await this.$http.get(
          `/validate/validate/is/complete?ywbh=${item.ywbh}`
        );
        if (dengbu && !dengbu.isPass) {
          this.$message.error(dengbu.mesg);
          return false;
        }
      }
      //第一个校验是否有抵押业务
      //第二个校验是否有 过户
      this.$loading.show();
      if (this.versionType.indexOf("重庆") >= 0) {
        let res = await this.$http.all([
          this.$http.post("/query/have/mortgage", [item.ywbh]),
          this.$http.post("/validate/validate/house/byType", {
            ywbh: item.ywbh,
            type: "买卖业务",
          }),
        ]);
        if (!(res[0][0].haveMortgage != true && res[1].result)) {
          this.$loading.hide();
          this.$message.error(
            "该业务无法申请注销,原因为:" + res[1].tips + "或已经生成抵押业务"
          );
          return false;
        }
      }
      this.$loading.show();
      let data = {};
      data.hd = {};
      data.ssywbh = item.ywbh;
      data.hd.ywxlxh = 16311;
      data.ywxh = "16316";

      let maimai = await this.$api.queryDetailData({
        ywbh: item.ywbh
      });
      let zjjgywbh = "";
      if (maimai.zjjg && maimai.zjjg.zjjgywbh) {
        zjjgywbh = maimai.zjjg.zjjgywbh;
      }
      try {
        data.hd.clfzjjgYhkhJdZjhm = maimai.hd.clfzjjgYhkhJdZjhm;
        data.hd.clfzjjgYhkhYdZjhm = maimai.hd.clfzjjgYhkhYdZjhm;
        data.hd.clfzjjgYhkhJdLianHangHao = maimai.hd.clfzjjgYhkhJdLianHangHao;
        data.hd.clfzjjgYhkhYdLianHangHao = maimai.hd.clfzjjgYhkhYdLianHangHao;

        data.hd.clfzjjgYhkhYdHm = maimai.hd.clfzjjgYhkhYdHm;
        data.hd.clfzjjgYhkhYdYhmc = maimai.hd.clfzjjgYhkhYdYhmc;
        data.hd.clfzjjgYhkhYdYhkh = maimai.hd.clfzjjgYhkhYdYhkh;

        (data.hd.clfzjjgYhkhJdHm = maimai.hd.clfzjjgYhkhJdHm),
          (data.hd.clfzjjgYhkhJdYhmc = maimai.hd.clfzjjgYhkhJdYhmc);
        data.hd.clfzjjgYhkhJdYhkh = maimai.hd.clfzjjgYhkhJdYhkh;
      } catch { }

      data.jd_gr = maimai.jd_gr;
      data.jd_f = maimai.jd_f;
      data.jd_ql = maimai.jd_ql;
      data.yd_gr = maimai.yd_gr;
      data.yd_f = maimai.yd_f;
      data.yd_ql = maimai.yd_ql;
      data.zjjg = maimai.zjjg;
      data.zjr = [];
      data.jd_gr = data.jd_gr.filter((item) => {
        return item.js.indexOf("代理") < 0 && item.grlb.indexOf("代理") < 0;
      });
      data.yd_gr = data.yd_gr.filter((item) => {
        return item.js.indexOf("代理") < 0 && item.grlb.indexOf("代理") < 0;
      });
      this.$loading.show();
      this.$api.saveData(data).then(async (res) => {
        this.$loading.show();
        if (zjjgywbh != "" && zjjgywbh != null && zjjgywbh != undefined) {
          let zjjgzxywbh = await this.zjjgzhuxiao(zjjgywbh);
          this.$api.queryhtpage({
            ywbh: zjjgzxywbh
          });
          await this.$http.post("/v2/business/save/pre/store", [{
            ywbh: res,
            type: "存量房网签注销",
            name: "clfzjjgzxywbh",
            data: zjjgzxywbh,
            sm: "存量房网签注销",
          },]);
        }
        if (this.versionType.indexOf("重庆") >= 0) {
          this.$router.push({
            path: "/fwmm_xq",
            query: {
              ywbh: res,
              ywxh: 16316
            },
          });
        } else {
          this.$router.push({
            path: "/detail_staff",
            query: {
              ywbh: res,
              ywxh: 16316
            },
          });
        }
      });
    },
    //同步生成资金监管注销业务 不需要等待注销业务生成完毕  只需要调用到生成就可以
    zjjgzhuxiao(zjjgywbh) {
      return new Promise((resolve) => {
        this.$api.queryDetailData({
          ywbh: zjjgywbh
        }).then((zjjg) => {
          let datat = {};
          datat.hd = {};
          datat.ssywbh = zjjgywbh;
          datat.hd.ywxlxh = 80092;
          datat.ywxh = "80093";
          try {
            datat.hd.clfzjjgYhkhJdZjhm = zjjg.hd.clfzjjgYhkhJdZjhm;
            datat.hd.clfzjjgYhkhYdZjhm = zjjg.hd.clfzjjgYhkhYdZjhm;
            datat.hd.clfzjjgYhkhJdLianHangHao =
              zjjg.hd.clfzjjgYhkhJdLianHangHao;
            datat.hd.clfzjjgYhkhYdLianHangHao =
              zjjg.hd.clfzjjgYhkhYdLianHangHao;

            datat.hd.clfzjjgYhkhYdHm = zjjg.hd.clfzjjgYhkhYdHm;
            datat.hd.clfzjjgYhkhYdYhmc = zjjg.hd.clfzjjgYhkhYdYhmc;
            datat.hd.clfzjjgYhkhYdYhkh = zjjg.hd.clfzjjgYhkhYdYhkh;

            (datat.hd.clfzjjgYhkhJdHm = zjjg.hd.clfzjjgYhkhJdHm),
              (datat.hd.clfzjjgYhkhJdYhmc = zjjg.hd.clfzjjgYhkhJdYhmc);
            datat.hd.clfzjjgYhkhJdYhkh = zjjg.hd.clfzjjgYhkhJdYhkh;
          } catch { }
          datat.jd_gr = zjjg.jd_gr;
          datat.jd_f = zjjg.jd_f;
          datat.jd_ql = zjjg.jd_ql;
          datat.yd_gr = zjjg.yd_gr;
          datat.yd_f = zjjg.yd_f;
          datat.yd_ql = zjjg.yd_ql;
          datat.zjjg = zjjg.zjjg;
          datat.zjr = zjjg.zjr;
          this.$api.saveData(datat).then((res) => {
            resolve(res);
          });
        });
      });
    },
    //交房即发证生成业务
    async jfjfzCreateYWBBHFn() {
      let zjrObj = null;
      //判断登录人是否是将登权利人
      if (this.isAgent) {
        zjrObj = {
          dwlb: this.grInfo.dwinfo.dwlb,
          dwqch: this.grInfo.dwinfo.dwqch,
          dwxh: this.grInfo.dwinfo.dwxh,
          grqch: this.grInfo.grqch,
          grxh: this.grInfo.grxh,
          zjhm: this.grInfo.zjhm,
          zjlb: this.grInfo.zjlb,
          zjrlb: "代理人",
        };
      }
      for (var index = 0; index < this.selected.length; index++) {
        let val = this.selected[index];
        let url, dqdwlb;
        url = "/spxf/business/house/info";
        if (this.versionType.indexOf("延安") != -1 && this.jfjfz) {
          url = "/v1/business/getJfjfzDetail";
          dqdwlb = this.grInfo.dqdwlb;
        } else {
          if (this.jfjfz && this.$bit.isKFQYFn() == "是") {
            dqdwlb = "有房家庭";
          } else {
            dqdwlb = this.grInfo.dqdwlb;
          }
        }
        let data = {
          ywxh: this.ywxh,
          ...val,
          ...{
            dqdwlb: dqdwlb,
            llywmc: this.ywdy.hddy.llywmc
          },
          xfcxtj: this.searchData,
        };
        await this.$http
          .post(url, data, {
            bitload: false
          })
          .then(async (res) => {
            let indexModulesData = await this.$bit.modulesDataFn(res);
            indexModulesData.ywxh = this.ywxh;
            if (this.$route.query.ywxlxh) {
              indexModulesData.hd.ywxlxh = this.ywdy.ywxl[0].ywdyxh;
              indexModulesData.hd.ywxlxhAbled = false;
            } else {
              indexModulesData.hd.ywxlxh = this.ywdy.ywxl[0].ywdyxh;
            }
            indexModulesData.hd.ywxlxh = this.ywdy.ywxl[0].ywdyxh;
            indexModulesData.sfcjdyyw = val.sfcjdyyw;
            //交房即发证
            if (+this.jfjfz == 1) {
              indexModulesData.hd.jfjfz = "是";
            }
            //获取联系信息
            await this.$bit
              .getLxxxFn(indexModulesData, this.ywdy.hddy)
              .then(async (resModulesData) => {
                indexModulesData = resModulesData;
                //添加当前人为代理人...
                if (
                  this.zjrData &&
                  this.$bit.isJDFn(indexModulesData, this.ywdy.hddy) != "是"
                ) {
                  indexModulesData.zjr.push(zjrObj);
                }
                //添加代理人
                if (this.grInfo.dwinfo.dwlb.indexOf("有房家庭") == -1) {
                  indexModulesData = this.$bit.addDLRFn(
                    indexModulesData,
                    this.ywdy.hddy,
                    "yd"
                  );
                }
                console.log(33333);
                //初始化快递信息
                indexModulesData = this.$bit.initKDXXFn(indexModulesData);
                //获取房屋信息之后先保存一次,即先生成业务编号
                console.log("初次保存的数据:", indexModulesData);
                if (index == 0) {
                  this.modulesData = indexModulesData;
                } else {
                  indexModulesData.glywbh = this.ywbh;
                }
                await this.$bit
                  .saveFn(indexModulesData, this.ywdy.hddy, this.ywxh, "")
                  .then(async (res1) => {
                    if (index == 0) {
                      this.ywbh = res1;
                    }
                    if (index == this.selected.length - 1) {
                      await this.$loading.hide();
                      await this.$bit.router.push("/detail_staff", {
                        ywbh: this.ywbh,
                        ywxh: this.ywxh,
                      });
                    }
                  });
              });
          })
          .catch(async (err) => {
            await this.$loading.hide();
          });
      }
    },
    //抵押多套
    async dyCreateYWBBHFn() {
      console.log(this.selected);
    },
    async switchExpandFn(item) {
      this.$loading.show()
      let index = this.expanded.findIndex((val) => val.uuid === item.uuid);
      if (item.lpb) {
        await this.$loading.show();
        if (index != -1) {
          this.expanded.splice(index, index > -1 ? 1 : 0);
        } else {
          if (this.singleExpand) {
            this.expanded = [];
            setTimeout(() => {
              this.expanded.push(item);
            }, 0);
          } else {
            setTimeout(() => {
              this.expanded.push(item);
            }, 0);
          }
        }
        await this.$loading.hide();
      } else {
        await this.$loading.show();
        await this.$http
        let obj = {
          ywxh: this.ywxh,
          ...item,
          xmmc: item.xmmc,
          grqch: item.dwqch ? item.dwqch : this.grInfo.dwinfo.dwqch,
          zjhm: item.dwzjhm ? item.dwzjhm : this.grInfo.dwinfo.zjhm,
          dqdwlb: this.grInfo.dwinfo.dwlb,
          llywmc: this.ywdy.hddy.llywmc,
          sjywmc: this.ywdy.hddy.sjywmc,
        }
        if(this.ywdy.hddy.sjywmc.indexOf('在建工程抵押')>=0||this.ywdy.hddy.sjywmc == '首次登记'||(this.versionType.indexOf('铜陵') != -1&&this.ywdy.hddy.sjywmc.indexOf('期房买卖') != -1)){
          obj = {...obj,...this.searchData}
        }
        this.$http.post(
            "/businesslpb/getlpb", {
            ...obj
          }, {
            bitload: false
          }
          )
          .then(async (res) => {
            if (res.lpb) {
              item.lpb = this.$bit.housesGroupFn(
                res.lpb, {},
                this.resultRefW - 24
              );
              if (index != -1) {
                this.expanded.splice(index, index > -1 ? 1 : 0);
              } else {
                if (this.singleExpand) {
                  this.expanded = [];
                  setTimeout(() => {
                    this.expanded.push(item);
                  }, 0);
                } else {
                  setTimeout(() => {
                    this.expanded.push(item);
                  }, 0);
                }
              }
              await this.$loading.hide();
            } else {
              await this.$loading.hide();
              await this.$confirm("未查询到该幢下户信息!", [{
                text: "知道了"
              },]);
            }
          })
          .catch(async (err) => {
            await this.$loading.hide();
            await this.$confirm("该幢下还未建户信息,请先建户!", [{
              text: "知道了"
            },]);
          });
      }
    },
    //处理选择的房屋信息
    dealSelectHFn() {
      let returnData = [];
      this.listData.forEach((zh) => {
        let lszh = Object.assign({}, zh);
        delete lszh.hList;
        delete lszh.hlist;
        delete lszh.lpb;
        lszh.hlist = [];
        if (zh.lpb) {
          zh.lpb.dy.forEach((dy) => {
            dy.c.forEach((c) => {
              c.h.forEach((h) => {
                if (h.sfyx == "1") {
                  let hObj = {
                    ...h
                  };
                  lszh.hlist.push(hObj);
                }
              });
            });
          });
          if (lszh.hlist && lszh.hlist.length > 0) {
            returnData.push(lszh);
          }
        }
      });
      return returnData;
    },
    xzbasqxg(){
      if(this.selected.length&&this.selected.length>=0){
        if(this.selected.length&&this.selected.length>=1){
          let xmmclist = []
          this.selected.forEach(item=>{
            if(xmmclist.indexOf(item.xmmc)<0){
              xmmclist.push(item.xmmc)
            }
          })
          if(xmmclist.length>1){
            this.$message.error('请选择一个项目名称下的楼幢数据!')
            return false
          }
        }
        
        this.$confirm(`是否按幢申请限制备案业务？`, [
				  { text: '否' },
          {
            text: '是',
            onPress: async () => {
              let request = []
              let zhlist = []
              this.selected.forEach(item=>{
                let obj = {
                  ywxh: this.ywxh,
                  ...item,
                  xmmc: item.xmmc,
                  grqch: item.dwqch ? item.dwqch : this.grInfo.dwinfo.dwqch,
                  zjhm: item.dwzjhm ? item.dwzjhm : this.grInfo.dwinfo.zjhm,
                  dqdwlb: this.grInfo.dwinfo.dwlb,
                  llywmc: this.ywdy.hddy.llywmc,
                  sjywmc: this.ywdy.hddy.sjywmc,
                }
                obj = JSON.parse(JSON.stringify({...obj}))
                try {
                  delete obj.lpb
                } catch (error) {
                  
                }
                request.push( this.$http.post("/businesslpb/getlpb", {...obj}) )
              })
              let zhdata =  await Promise.all([...request])
              this.selected.forEach((item,index)=>{
                let lszh = Object.assign({}, item);
                delete lszh.hList;
                delete lszh.hlist;
                delete lszh.lpb;
                lszh.hlist = zhdata[index].lpb;
                zhlist.push(lszh)
              })
              this.xzbasq(zhlist)
            }
          }
			]);
      }else{
        this.xzbasq()
      }
    },
    async xzbasq(zhlistdata) { 
        this.$loading.show();
        let zhlist = []
        if(zhlistdata!=null){
          zhlist = zhlistdata
        }else{
          zhlist = this.dealSelectHFn();
        }
        if (zhlist.length < 1) {
          this.$loading.hide();
          this.$message.warning("请先选择不动产!");
          return false;
        }
        let data = {
          ywxh: this.ywxh,
          ...zhlist[0].hlist[0],
          ...{
            dqdwlb: this.grInfo.dqdwlb,
            llywmc: this.ywdy.hddy.llywmc,
            sjywmc: this.ywdy.hddy.sjywmc,
            ...this.searchData,
          },
          jzhwzht:2
        };
        this.$http.post("/businesslpb/getHouseDetail", data, {bitload: false}).then(async (res) => {
            let indexModulesData = await this.$bit.modulesDataFn(res);
            indexModulesData.ywxh = this.ywxh;
            indexModulesData.businessinfo.wqxtywzt = zhlist[0].hlist[0].ywxl ?
              zhlist[0].hlist[0].ywxl :
              "";
            indexModulesData.hd.ywxlxh = this.ywdy.ywxl[0].ywdyxh;
            if (this.versionType.indexOf("北海") >= 0) {
              indexModulesData = this.$bit.addJDQLFn(
                indexModulesData,
                this.ywdy.hddy,
                this.grInfo
              );
            } else {
              indexModulesData = this.$bit.addJDGRFn(
                indexModulesData,
                this.ywdy.hddy
              );
              indexModulesData = this.$bit.addJDQLFn(
                indexModulesData,
                this.ywdy.hddy,
                this.grInfo
              );
            }
            //加入多个房子
            indexModulesData.yd_f.zhlist = zhlist;
            //初始化快递信息
            indexModulesData = this.$bit.initKDXXFn(indexModulesData);
            //生成业务
            await this.$bit
              .saveFn(indexModulesData, this.ywdy.hddy, this.ywxh, "")
              .then(async (res) => {
                await this.$loading.hide();
                await this.$message.success("业务创建成功!");
                await this.$bit.router.replace("/detail_staff", {
                  ywbh: res,
                  ywxh: this.ywxh,
                });
              });
          });
          return false
    },
    async xfxzbasq() {
      this.$loading.show();
      let zhlist = this.dealSelectHFn();
      console.log(zhlist);
      if (zhlist.length < 1) {
        this.$loading.hide();
        this.$message.warning("请先选择不动产!");
        return false;
      }
      let data = {
        ywxh: this.ywxh,
        ...zhlist[0].hlist[0],
        ...{
          dqdwlb: this.grInfo.dqdwlb,
          llywmc: this.ywdy.hddy.llywmc,
          sjywmc: this.ywdy.hddy.sjywmc,
          ...this.searchData,
        },
        jzhwzht:3
      };
      this.$http
        .post("/businesslpb/getHouseDetail", data, {
          bitload: false
        })
        .then(async (res) => {
          let indexModulesData = await this.$bit.modulesDataFn(res);
          indexModulesData.ywxh = this.ywxh;
          indexModulesData.businessinfo.wqxtywzt = zhlist[0].hlist[0].ywxl ?
            zhlist[0].hlist[0].ywxl :
            "";
          indexModulesData.hd.ywxlxh = this.ywdy.ywxl[0].ywdyxh;
            indexModulesData = this.$bit.addJDQLFn(
              indexModulesData,
              this.ywdy.hddy,
              this.grInfo
            );
          
          //加入多个房子
          indexModulesData.yd_f.zhlist = zhlist;
          //初始化快递信息
          indexModulesData = this.$bit.initKDXXFn(indexModulesData);
          //生成业务
          await this.$bit
            .saveFn(indexModulesData, this.ywdy.hddy, this.ywxh, "")
            .then(async (res) => {
              await this.$loading.hide();
              await this.$message.success("业务创建成功!");
              await this.$bit.router.replace("/detail_staff", {
                ywbh: res,
                ywxh: this.ywxh,
              });
            });
        });
    },
    async zjgcdy() {
      this.$loading.show();
      let zhlist = this.dealSelectHFn();
      let postArr = [];
      console.log(zhlist);
      if (zhlist.length < 1) {
        this.$loading.hide();
        this.$message.warning("请先选择不动产!");
        return false;
      }
      zhlist.forEach(zh=>{
        postArr.push(this.$http.post('/businesslpb/getHouseDetail', { ywxh: this.ywxh,...zh.hlist[0],...{dqdwlb: this.grInfo.dqdwlb,llywmc: this.ywdy.hddy.llywmc,sjywmc: this.ywdy.hddy.sjywmc,...this.searchData,},jzhwzht:2,zhdjdydm:zh.zhdjdydm}, {bitload: false}));
      })
      this.$http.all(postArr).then(async (res) => {
        let indexModulesData = {}
        if(zhlist.length<2){
          indexModulesData = await this.$bit.modulesDataFn(res[0]);
        }else{
          indexModulesData = await this.$bit.mergeModulesDataFn(res);
        }
           
          console.log(123545552,indexModulesData)
         
          indexModulesData.ywxh = this.ywxh;
          try {
            indexModulesData.businessinfo.wqxtywzt = zhlist[0].hlist[0].ywxl ?
            zhlist[0].hlist[0].ywxl :
            "";
          } catch (error) {
            
          }
      
          indexModulesData.hd.ywxlxh = this.ywdy.ywxl[0].ywdyxh;
          indexModulesData = this.$bit.addJDGRFn(
            indexModulesData,
            this.ywdy.hddy
          );
          indexModulesData = this.$bit.addJDQLFn(
            indexModulesData,
            this.ywdy.hddy,
            this.grInfo
          );
          
          //加入多个房子
          indexModulesData.yd_f.zhlist = zhlist;
          //初始化快递信息
          indexModulesData = this.$bit.initKDXXFn(indexModulesData);
          if(this.ywdy.hddy.sjywmc == '首次登记'){
            indexModulesData =  this.scdjDataChange(indexModulesData)
          }
          if(this.ywdy.hddy.sjywmc == '不动产在建工程抵押注销'){
            indexModulesData.optUserID =  this.grInfo.grxh
          }
          
          //生成业务
          await this.$bit
            .saveFn(indexModulesData, this.ywdy.hddy, this.ywxh, "")
            .then(async (res) => {
              await this.$loading.hide();
              await this.$message.success("业务创建成功!");
              if(this.ywdy.hddy.sjywmc == '首次登记'){
                await this.$bit.router.replace("/detail_scdj", {
                  ywbh: res,
                  ywxh: this.ywxh,
                });
              }else{
                await this.$bit.router.replace("/detail_staff", {
                  ywbh: res,
                  ywxh: this.ywxh,
                });
              }
             
            });
        });
    },
    
    scdjDataChange(indexModulesData){
			let data = JSON.parse(JSON.stringify(indexModulesData)) 
			data.jd_gr = indexModulesData.yd_gr.filter(item=>{
				return item.qllb == '所有权'
			})
			data.jd_gr.forEach(item=>{
				item.grlb = '受让方'
				item.js = '受让方'
			})
			data.jd_ql = {syq:[],xzq:[],yyq:[],dyq:[]}
			data.jd_ql.syq = JSON.parse(JSON.stringify(data.yd_ql.syq )) 
			data.jd_f = data.yd_f
			return data
		},
  },
};
</script>

<style lang="scss" scoped>
.page-list {
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.tip-div {
  padding: 0 16px;
  text-align: center;
  line-height: 20px;

  span {
    display: block;
  }
}

.result-div {
  width: 100%;
  overflow: hidden;
}

.create-btn-div {
  position: fixed;
  right: 60px;
  bottom: 100px;
  z-index: 4;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.create-btn {
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #1976d2;
  color: #fff;
  width: 50px;
  height: 50px;
  border-radius: 2px;
  overflow: hidden;
  opacity: 1;
  position: relative;
  cursor: pointer;
  margin-top: 1px;
  font-size: 15px;
}

.select-div {
  width: 100%;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding-right: 16px;
}

.list-item {
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
  min-height: initial;
  line-height: 22px;
  padding: 10px;
  font-size: 16px;
}

@media screen and (min-width: 960px) {
  .search-div {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: nowrap;
    flex-direction: column;

    .r {
      width: 100%;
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
    .r {
      text-align: right;
    }
  }
}
</style>
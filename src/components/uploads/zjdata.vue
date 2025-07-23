<!-- 上传资料 -->
<template>
  <div>
    <v-form ref="form_upload" lazy-validation>
      <v-btn style="margin-left:5px;margin-top:5px" @click="gxqzqzwj" depressed small color="primary" v-if="shenqing&&versionType.indexOf('邢台')>=0&&(data.hd .llywmc.indexOf('抵押') != -1)">
        获取签署文件
      </v-btn>
      <v-btn style="margin-left:5px;margin-top:5px" @click="gxqzqzwj" depressed small color="primary" v-if="shenqing&&versionType.indexOf('铜陵')>=0&&sfqzqzvalue=='是'&&grInfo.dqdwlb.indexOf('有房家庭') == -1">
        获取签署文件
      </v-btn>
      <v-btn style="margin-left:5px;margin-top:5px" @click="gxqzqzwj" depressed small color="primary" v-else-if="shenqing&&versionType.indexOf('铜陵')>=0&&sfqzqzvalue=='是'&&ywdy&&ywdy.hddy&&showqzyw.indexOf(ywdy.hddy.sjywmc)<0">
        获取签署文件
      </v-btn>
      <!-- <v-btn style="margin-left:10px" @click="uploadVideo" depressed small color="primary" v-if="versionType.indexOf('铜陵')>=0&&sfqzqzvalue=='是'">
        获取视频认证文件
      </v-btn> -->
      <!-- <v-btn v-for="(item,index) in VideoList" :key="'111'+index" style="margin-left:5px;margin-top:5px" @click="uploadVideo(item)" depressed small color="primary" v-if="versionType.indexOf('铜陵')>=0&&sfqzqzvalue=='是'">
        查看{{item.userName}}认证视频
      </v-btn> -->
      <v-btn style="margin-left:5px;margin-top:5px" @click="TLMultipleDzzzDialog = true" depressed small color="primary" v-if="shenqing&&versionType.indexOf('铜陵')>=0">
        获取电子证照
      </v-btn>
      <div v-if="!uploadState || !uploadEdit">
        <div class="bit-title" v-if="!notitle">
          <bit-title :title="title">
            <slot name='title'></slot>
            <template slot="btn" v-if="uploadEdit">
              <v-btn class="add-btn" depressed text color="primary" @click="getList" v-if="isgetList && $bit.deviceType == 'Mobile'">
                <span style="font-size: 16px">获取电子证照</span>
              </v-btn>
            </template>
            <template slot="btn">
              <v-btn color="error" @click="carmerShow = false" v-if="
                (grInfo.dqdwlb.indexOf('资规') != -1 ||
                 grInfo.dqdwlb.indexOf('住建') != -1||
                 grInfo.dqdwlb.indexOf('银行') != -1||
                 grInfo.dqdwlb.indexOf('担保企业') != -1) &&
                $bit.deviceType == 'PC' &&
                carmerShow &&
                versionType.indexOf('盐城') == -1
              ">关闭高拍仪</v-btn>
              <v-btn color="primary" @click="highCarmer" v-if="
                (grInfo.dqdwlb.indexOf('资规') != -1 ||
                grInfo.dqdwlb.indexOf('住建') != -1||
                grInfo.dqdwlb.indexOf('银行') != -1||
                grInfo.dqdwlb.indexOf('担保企业') != -1
                ) &&
                $bit.deviceType == 'PC' &&
                uploadEdit&&
                !carmerShow &&
                versionType.indexOf('盐城') == -1&&versionType.indexOf('北海') == -1&&versionType.indexOf('邢台') == -1&&versionType.indexOf('济源') == -1
              ">使用高拍仪</v-btn>
            </template>
          </bit-title>
        </div>
        <template v-if="$bit.deviceType != 'PC'&&uploadEdit">
          <v-btn icon color="primary" @click="refresh" style="position: fixed; top: 140px; right: 30px">
            <v-icon>mdi-cached</v-icon>
          </v-btn>
        </template>
        <template v-if="$bit.deviceType == 'PC'&&uploadEdit&&refreshOrupload&&versionType.indexOf('重庆') == -1&&modulesData.ywxh!='85004'">
          <v-tooltip bottom>
            <template v-slot:activator="{ on, attrs }">
              <v-icon color="primary" @click="refresh" dark v-bind="attrs" v-on="on" style="position: fixed; top: 140px; right: 70px">
                mdi-cached
              </v-icon>
            </template>
            <span>刷新</span>
          </v-tooltip>
        </template>
        <template>
        </template>
        <template v-if="$bit.deviceType == 'PC'&&grInfo.dqdwlb.indexOf('资规')==-1&&grInfo.dqdwlb.indexOf('住建')==-1&&uploadEdit&&refreshOrupload">
          <v-tooltip bottom>
            <template v-slot:activator="{ on, attrs }">
              <v-icon color="primary" @click="scanUpload" v-bind="attrs" v-on="on" dark style="position: fixed; top: 140px; right: 30px">
                mdi-cellphone-android
              </v-icon>
            </template>
            <span>扫码上传</span>
          </v-tooltip>
        </template>
        <div v-if="VideoList.length>0" class="modules-content pt-3" >
          <div class="zj-title" style="display: flex; align-items: center">
            <span>视频认证:</span>
          </div>
          <template >
            <videoupload ref="videoupload2" :showDelete="false" :uploadAble="uploadEdit" :ywbh="ywbh" :wjxh="'dzqz'" :wjmc="'视频名称'" :imgdata="VideoList"></videoupload>
          </template>
        </div>
        <div class="modules-content pt-3" v-for="(up, index) in zjlistData" :key="index">
          <!-- 2022-8-26 邢台房屋权属证明查询显示文件上传说明 -->
          <template v-if="ywxlxh=='ownershipSearch'&&up.wjmc !== '电子签名'">
            <div class="zj-title" style="display: flex; align-items: center">
              <span v-if="up.wjmc=='身份证'"><span v-if="up.sfbc==1" style="color:red;">*</span>{{ up.wjmc }}(监护人的身份证):</span>
              <span v-else-if="up.wjmc=='户口簿图片'"><span v-if="up.sfbc==1" style="color:red;">*</span>{{ up.wjmc }}(户口本首页、监护人页、未成年人页):</span>
              <span v-else><span v-if="up.sfbc==1" style="color:red;">*</span>{{ up.wjmc }}:</span>
            </div>
            <up-load :filelist="zjlistData" @refresh="refresh"  :uploadAble="uploadEdit" :ywbh="ywbh" :wjxh="up.wjxh" :wjmc="up.wjmc" :imgdata="up.uploadList" :carmerShow="carmerShow" :modulesData="modulesData" :sfuploadsfz="sfzupload" :xczuploadxcz="xczupload"></up-load>
          </template>
          <template v-if="up.wjmc !== '电子签名'&&ywxlxh!='ownershipSearch'">
            <span style="
              color: #f0ad4e;
              font-size: 14px;
              display: block;
              margin-left: 10px;
            " v-if="
              (confirm.isJJr == '是' ||
                grInfo.dqdwlb.indexOf('资规') != -1 ||
                grInfo.dqdwlb.indexOf('住建') != -1) &&
              zjSet(up.wjmc) &&
              versionType.indexOf('盐城') !== -1
            ">请转出方、转入方都授权/录入完毕以后再拉取</span>
            <div class="zj-title" style="display: flex; align-items: center">
              <span>{{ up.wjmc }} <span v-if="up.sfbc==1" style="color:red;">*</span>:</span>
              <v-btn class="add-btn" color="primary" depressed text @click="getYCmarry(up.wjmc, up.wjxh, index)" v-if="
              versionType.indexOf('盐城') !== -1 &&
                zjSet(up.wjmc) &&
                uploadEdit&&zjEdit(up.wjmc)
              "><span style="font-size: 16px">获取电子证照</span>
              </v-btn>
              <span style="
              color: #f0ad4e;
              font-size: 14px;
              display: block;
              margin-left: 10px;
            " v-if=" versionType.indexOf('盐城') !== -1 &&uploadEdit&&zjTitle(up.wjmc)">{{zjTitle(up.wjmc)}}</span>
              <v-btn class="add-btn" color="primary" depressed text @click="getLYGmarry(up.wjmc, up.wjxh, index)" v-if="
              versionType.indexOf('连云港') !== -1 &&
                zjSet(up.wjmc) &&
                uploadEdit&&zjEdit(up.wjmc)
              "><span style="font-size: 16px">获取电子证照</span>
              </v-btn>

              <!-- <v-btn class="add-btn" color="primary" depressed text @click="openTLDialog(up.wjmc, up.wjxh, index)" v-if="
              versionType.indexOf('铜陵') !== -1  && $bit.deviceType == 'PC' &&
                zjSet(up.wjmc) && up.wjmc!='婚姻证明' &&
                uploadEdit&&zjEdit(up.wjmc)
              "><span style="font-size: 16px">获取电子证照</span>
              </v-btn>
              <v-btn class="add-btn" color="primary" depressed text @click="openTLDialog(up.wjmc, up.wjxh, index)" v-if="
              versionType.indexOf('铜陵') !== -1  && $bit.deviceType == 'PC' &&
                zjSet(up.wjmc) && up.wjmc=='婚姻证明' &&
                uploadEdit&&zjEdit(up.wjmc)
              "><span style="font-size: 16px">获取结婚电子证照</span>
              </v-btn>
              <v-btn class="add-btn" color="primary" depressed text @click="openTLDialog('中华人民共和国离婚证', up.wjxh, index)" v-if="
              versionType.indexOf('铜陵') !== -1  && $bit.deviceType == 'PC' &&
                zjSet(up.wjmc) && up.wjmc=='婚姻证明' &&
                uploadEdit&&zjEdit(up.wjmc)
              "><span style="font-size: 16px">获取离婚电子证照</span>
              </v-btn>
              <v-btn class="add-btn" color="primary" depressed text @click="tlGetTdXx(up.wjmc, up.wjxh, index)" v-if="
              versionType.indexOf('铜陵') !== -1 && uploadEdit && up.wjmc=='土地房屋资产调拨信息'
              "><span style="font-size: 16px">获取电子证照</span>
              </v-btn> -->

              
              <!-- <v-btn class="add-btn" color="primary" depressed text @click="renlian(up.wjmc, up.wjxh, index)" v-if="
              versionType.indexOf('铜陵') !== -1  && $bit.deviceType == 'Mobile'  && 
                zjSet(up.wjmc) &&
                uploadEdit&&zjEdit(up.wjmc)
              "><span style="font-size: 16px">人脸获取</span>
              </v-btn> -->
              <v-btn class="add-btn" color="primary" depressed text @click="getWsxxFn()" v-if="
						  versionType.indexOf('连云港') !== -1&&up.wjmc=='税票' && uploadEdit&&zjEdit(up.wjmc)
						  "><span style="font-size: 16px">获取电子税票</span>
              </v-btn>
              <!-- <v-btn class="add-btn" color="primary" depressed text @click="videoRecord" v-if="
              up.wjmc=='视频询问' && uploadEdit && $bit.deviceType == 'Mobile'
              "><span style="font-size: 16px">录制视频</span>
              </v-btn> -->
              <!-- 重庆电子证照 直接使用盐城的 2022-7-1 -->
              <v-btn class="add-btn" color="primary" depressed text @click="getYCmarry(up.wjmc, up.wjxh, index)" v-if="
              versionType.indexOf('重庆') !== -1 &&
                zjSet(up.wjmc) &&
                uploadEdit&&zjEdit(up.wjmc)
              "><span style="font-size: 16px">获取电子证照</span>
              </v-btn>
              <!-- 延安-登记申请表 可点击预览 20220806 -->
              <v-btn class="add-btn" color="primary" depressed text @click="seeDjSqb(up.wjmc)" v-if="
              versionType.indexOf('延安') !== -1 && (up.wjmc.indexOf('登记申请表')!=-1 || up.wjmc.indexOf('委托书')!=-1) && uploadEdit
              "><span style="font-size: 16px">点击预览</span>
              </v-btn>
              <v-btn class="add-btn" color="primary" depressed text @click="seeDjSqs(up.wjmc)" v-if="
              versionType.indexOf('盐城') !== -1 && up.wjmc.indexOf('登记申请书')!=-1 && uploadEdit
              "><span style="font-size: 16px">点击预览</span>
              </v-btn>
              <!-- 王剑峰20220412-001 交房即发证才有-->
              <template v-if="versionType.indexOf('盐城') !== -1&&data.hd.jfjfz &&up.wjmc=='完税证明'&&(modulesData.ywxh=='15951'||modulesData.ywxh=='17709')">
                <template v-if=" data.hd.jfjfz == '是'">
                  <span style="color:red">是否已经缴纳契税:</span>
                  <v-radio-group row dense @change="dzsphmDialogFn" v-model="sfjnqs" :rules="formRules.NOEmpty" :disabled="!uploadEdit||modulesData.hd.sfjnwszm=='否'||modulesData.hd.sfjnwszm=='是'">
                    <v-radio label="是" value="是"></v-radio>
                    <v-radio label="否" value="否"></v-radio>
                  </v-radio-group>
                </template>
              </template>
              <!-- 授权委托-上传身份证增加提示 -->
              <template  v-if="versionType.indexOf('铜陵') !== -1&&up.wjmc=='身份证'&&modulesData.ywxh=='24011'">
                <span>请上传委托双方的身份证照片</span>
              </template>
              <v-btn class="add-btn" depressed text color="primary" @click="getDataList(up.wjmc, up.wjxh, index)" v-if="(grInfo.dwinfo.dwqch == '铜陵市不动产登记中心'||grInfo.dwinfo.dwqch == '枞阳县不动产登记服务中心')&&up.wjmc=='其他涉税资料'&&versionType.indexOf('铜陵') !== -1">
                <span style="font-size: 16px">拉取资料</span>
              </v-btn>
              <v-btn class="add-btn" depressed text color="primary" @click="openDHYDialog(up.wjmc, up.wjxh, index)" v-if="up.wjmc=='其他涉税资料'&&(versionType.indexOf('铜陵') !== -1||versionType.indexOf('延安') !== -1)&&$bit.deviceType == 'PC'">
                <span style="font-size: 16px">多合一查询</span>
              </v-btn>
            </div>
            <up-load v-if="up.wjmc.indexOf('视频询问')==-1"  :filelist="zjlistData" @refresh="refresh" :uploadAble="uploadEdit" :ywbh="ywbh" :wjxh="up.wjxh" :wjmc="up.wjmc" :imgdata="up.uploadList" :carmerShow="carmerShow" :modulesData="modulesData" :zjchange="zjchange" :sfuploadsfz="sfzupload" :xczuploadxcz="xczupload"></up-load>
            <videoupload ref="videoupload" v-if="up.wjmc.indexOf('视频询问')!=-1&&versionType.indexOf('宝鸡') == -1" :uploadAble="uploadEdit" :ywbh="ywbh" :wjxh="up.wjxh" :wjmc="up.wjmc" :imgdata="up.uploadList"></videoupload>
            <bjvideoupload ref="videoupload" v-if="up.wjmc.indexOf('视频询问')!=-1&&versionType.indexOf('宝鸡') != -1" :imgdata="up.uploadList"></bjvideoupload>
          </template>
        </div>
        
        <template v-if="captureDeviceTlShow">
          <capture-device-tl :data="zjlistData" :ywbh="ywbh" @upload="captureUploadFn" @hide="hideFn"></capture-device-tl>
        </template>
        <!-- 高拍仪 -->
        <template v-if="carmerShow">
          <div style="
            position: absolute;
            top: 110px;
            right: 100px;
            cursor: pointer;
            z-index: 99;
          " v-drag>
            <img style="width: 800px; height: 600px" class="xform" :src="gpyVideoSrc" />
            <br />
          </div>
        </template>
      </div>
      <zjupload :ywbh="ywbh" v-if="uploadState && uploadEdit" @ZJdetail="editZj"></zjupload>
      <!-- 铜陵批量获取电子证照 -->
      <v-dialog v-model="TLMultipleDzzzDialog" max-width="400">
        <v-card>
          <v-card-text>
            <bit-checkbox v-model="TLDzzzlistSelectArr" :items="[{text:item.wjmc,value:zjName(item.wjmc)}]" v-for="(item,index) in TLDzzzListData" :key="'TLCheckbox_'+index" style="padding-top:10px;"></bit-checkbox>
          </v-card-text>
          <v-card-actions v-if="$bit.deviceType == 'PC'">
            <v-spacer></v-spacer>
            <v-btn color="green darken-1" text @click="()=>{this.TLMultipleDzzzDialog = false;this.TLDzzzlistSelectArr = [],this.isMultipleModel = false}">
              取消
            </v-btn>
            <v-btn color="green darken-1" text @click="getMultipleTLDzzzByToken">
              扫码枪获取
            </v-btn>
            <v-btn color="green darken-1" text @click="wstsm('multiple')">
              皖事通扫码获取
            </v-btn>
          </v-card-actions>
          <v-card-actions v-if="$bit.deviceType == 'Mobile'">
            <v-spacer></v-spacer>
            <v-btn color="green darken-1" text @click="()=>{this.TLMultipleDzzzDialog = false;this.TLDzzzlistSelectArr = [],this.isMultipleModel = false}">
              取消
            </v-btn>
            <v-btn color="green darken-1" text @click="getMultipleTLDzzzByFace">
              人脸获取
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
      <!-- 铜陵电子证照选择 -->
      <v-dialog v-model="TLSelectDialog" max-width="290">
        <v-list>
          <v-list-item-group color="primary">
            <v-list-item @click="tlsmq">
              <v-list-item-icon>
                <v-icon>mdi-smoke-detector</v-icon>
              </v-list-item-icon>
              <v-list-item-content style="margin-left: -32px">
                <v-list-item-title>扫码枪获取</v-list-item-title>
              </v-list-item-content>
            </v-list-item>
            <v-list-item @click="wstsm">
              <v-list-item-icon>
                <v-icon>mdi-smoke-detector</v-icon>
              </v-list-item-icon>
              <v-list-item-content style="margin-left: -32px">
                <v-list-item-title>皖事通扫码获取</v-list-item-title>
              </v-list-item-content>
            </v-list-item>
          </v-list-item-group>
        </v-list>
      </v-dialog>
      <!-- 铜陵电子证照token输入 -->
      <v-dialog v-model="TLDialog" max-width="290">
        <v-card>
          <v-card-text>
            <bit-input v-model="authToken" placeholder="请使用扫码枪扫描获取token"></bit-input>
          </v-card-text>
          <v-card-actions v-if="!isMultipleModel">
            <v-spacer></v-spacer>
            <v-btn color="green darken-1" text @click="()=>{this.TLDialog = false;this.authToken = ''}">
              取消
            </v-btn>
            <v-btn color="green darken-1" text @click="getTLmarry">
              确认
            </v-btn>
          </v-card-actions>
          <v-card-actions v-if="isMultipleModel">
            <v-spacer></v-spacer>
            <v-btn color="green darken-1" text @click="()=>{this.TLDialog = false;this.authToken = ''}">
              取消
            </v-btn>
            <v-btn color="green darken-1" text @click="getMultipleTLDzzz(authToken)">
              确认
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
      <!-- 面对面模式获取皖事通二维码前选择权利人 -->
      <v-dialog v-model="staffSelectDialog" max-width="290">
        <v-card>
          <v-card-text>
            <v-radio-group v-model="staffUserIndex">
              <span class="my-1" v-for="(user,index) in staffUserList" :key="index">
                <v-radio :value="index" :label="user.grqch"></v-radio>
              </span>
            </v-radio-group>
          </v-card-text>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn color="green darken-1" text @click="()=>{this.staffSelectDialog = false}">
              取消
            </v-btn>
            <v-btn color="green darken-1" text @click="wstStaffSm">
              确认
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
      <!-- 面对面模式批量获取皖事通二维码前选择权利人 -->
      <v-dialog v-model="multipleStaffSelectDialog" max-width="290">
        <v-card>
          <v-card-text>
            <v-radio-group v-model="staffUserIndex">
              <span class="my-1" v-for="(user,index) in staffUserList" :key="index">
                <v-radio :value="index" :label="user.grqch"></v-radio>
              </span>
            </v-radio-group>
          </v-card-text>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn color="green darken-1" text @click="()=>{this.multipleStaffSelectDialog = false}">
              取消
            </v-btn>
            <v-btn color="green darken-1" text @click="wstMultipleStaffSm">
              确认
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
      <!-- 铜陵电子证照token输入 -->
      <v-dialog v-model="TLWSTSMDialog" max-width="350">
        <v-card>
          <v-card-title>
            <span class="headline" style="color: orange">请使用皖事通扫描二维码</span>
          </v-card-title>
          <v-container>
            <v-img ref="WSTQRCode" :src="WSTQRCode" width="200" height="200" style="margin:auto"></v-img>
          </v-container>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn color="green darken-1" text @click="()=>{this.TLWSTSMDialog = false}">
              取消
            </v-btn>
            <v-btn color="green darken-1" text @click="getWSTQRCode">
              重新获取二维码
            </v-btn>
            <v-btn color="green darken-1" text @click="TLdownload">
              下载
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
      <!-- 铜陵多合一查询 -->
      <v-dialog v-model="TLDialogDHY" hide-overlay fullscreen>
        <v-card>
          <v-toolbar dark color="primary">
            <v-spacer></v-spacer>
            <v-btn icon dark @click="TLDialogDHY=false">
              <v-icon large>mdi-close</v-icon>
            </v-btn>
          </v-toolbar>
          <v-card-text class="pa-2 pb-3 pt-1">
            <v-row style="padding:0;margin:0;">
              <v-col cols="12" sm="12" md="6" lg="4">
                <bit-input class="search-input" v-model="DHYbdcdydm" auto-grow label="不动产单元号"></bit-input>
              </v-col>
              <v-col cols="12" sm="12" md="6" lg="4">
                <v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="getDHYdata">
                  <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
                  搜索
                </v-btn>
              </v-col>
            </v-row>
            <v-row style="padding:0;margin:0;">
              <v-col cols="12" style="padding:0;margin:0;">
                <v-tabs v-model="DHYtab" @change="DHYtabChange">
                  <template v-for="(item,index) in DHYitems">
                    <v-tab :value="index" :key="'DHYtab_' + index">{{item.name}}(点击查询)</v-tab>
                    <v-tab-item :value="index" :key="'DHYtabitem_' + index" v-if="item.data.inFaceName">
                      <p class='DHYtitle'>{{item.data.inFaceName}}</p>
                      <v-row style="padding:0;margin:0;">
                        <v-col cols="12" sm="12" md="6" lg="3" v-for="(item1,index) in item.data.dataInfo" :key="'item_' + index" style="display:flex;padding:0;margin:0;">
                          <div class="DHYitem bgc">{{item1.key}}</div>
                          <div class="DHYitem ">{{item1.value}}</div>
                        </v-col>
                      </v-row>
                      <p class='DHYtitle divider'>----------------------------以下为附件材料----------------------------</p>
                      <v-row style="padding:0;margin:0;" v-for="(item2,index) in item.data.dataFileList" :key="'item_fiel_' + index">
                        <v-col class="DHYitemfile bgc" style="display:flex;padding:0;margin:0;">
                          {{item2.fname}}
                        </v-col>
                        <v-col class="DHYitemfile" cols="9" style="display:flex;padding:0;margin:0;">
                          {{item2.name}}
                        </v-col>
                        <v-col class="DHYitemfile bgc" style="display:flex;padding:0;margin:0;">
                          <span style="cursor:pointer;margin-right:20px;" @click="openFile(item2.path)">预览</span>
                          <span style="cursor:pointer;" @click="link(item2)">关联</span>
                        </v-col>
                      </v-row>
                      <p class='DHYtitle divider'>---------------------------------------------------------------------</p>
                      <v-row style="padding:0;margin:0;">
                        <v-col class="DHYitemfile bgc" style="display:flex;padding:0;margin:0;">
                          查询时间
                        </v-col>
                        <v-col class="DHYitemfile" cols="9" style="display:flex;padding:0;margin:0;border-right:0">
                          {{item.data.queryTime}}
                        </v-col>
                        <v-col class="DHYitemfile" style="display:flex;padding:0;margin:0;border-left:0"></v-col>
                      </v-row>
                    </v-tab-item>
                  </template>
                </v-tabs>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-dialog>
      <!-- 铜陵拉取资料 -->
      <v-dialog v-model="TLDialog1" max-width="500">
        <v-card>
          <v-card-text class="pa-2 pb-3 pt-1">
            <template v-if="isShowList==1">
              <v-btn class="add-btn" depressed text color="primary" v-for="(dataItem,index) in dataList" :key="index" @click="setParams(dataItem)">
                <span style="font-size: 16px">{{dataItem.certificateType}}</span>
              </v-btn>
            </template>
            <template v-if="isShowList==2">
              <template v-for="(value,key,index) in selectItem">
                <bit-input v-if="key=='certificateType'" :key="index" v-model="paramData[key]" disabled></bit-input>
              </template>
              <template v-for="(value,key,index) in selectItem">
                <bit-input v-if="key!='jgbmArr'&&key!='jgbm'&&key!='certificateType'&&key!='imgBase64_file'" :key="index" v-model="paramData[key]" :placeholder="'请输入' + value"></bit-input>
                <input :key="index" v-if="key=='imgBase64_file'" placeholder="请选择人像文件" type="file" accept="image/*" capture="camera" @change="onRenXiangChange" />
                <v-select v-if="key=='jgbm'" :key="index" :items="selectItem.jgbmArr" noDefault item-text="gzjgmc" item-value="gzjgbm" v-model="paramData[key]" label="请选择公证机构"></v-select>
              </template>
            </template>
            <template v-if="isShowList==3">
              <template v-for="(item,index) in dataInfoList">
                <template v-for="(value,key,index1) in item">
                  <bit-input v-if="key != '项目详情链接'" :key="'input_' + index1 + 'aa' + index" :value="value" :label="key" disabled></bit-input>
                  <div @click="openFile(value)" v-if="key == '项目详情链接'" title="点击打开链接" :key="'input_' + index1 + 'aa' + index" style="cursor:pointer;">
                    <bit-input :value="value" :label="key" disabled></bit-input>
                  </div>
                  <br :key="'br_' + index1">
                </template>
              </template>
            </template>
          </v-card-text>
          <v-card-actions>
            <template v-if="isShowList==1">
              <v-spacer></v-spacer>
              <v-btn color="green darken-1" text @click="()=>{this.TLDialog1 = false;this.dataList = []}">
                取消
              </v-btn>
            </template>
            <template v-if="isShowList==2">
              <v-spacer></v-spacer>
              <v-btn color="green darken-1" text @click="()=>{this.selectItem = [];this.paramData = {};this.isShowList = 1}">
                返回
              </v-btn>
              <v-btn color="green darken-1" text @click="getDataDetali">
                确认
              </v-btn>
            </template>
            <template v-if="isShowList==3">
              <v-spacer></v-spacer>
              <v-btn color="green darken-1" text @click="()=>{this.dataInfoList = [];this.setDataList = [];this.isShowList = 2}">
                返回
              </v-btn>
              <v-btn color="green darken-1" text @click="setDataDetail">
                确认
              </v-btn>
            </template>
          </v-card-actions>
        </v-card>
      </v-dialog>
      <!-- 盐城电子税票号码填写 -->
      <v-dialog v-model="ycdzspDialog" max-width="500">
        <v-card>
          <v-card-text style="padding:0px 12px">
            <v-form ref="form_gz" lazy-validation v-model="valid_gz">
              <v-row>
                <v-col cols="12">
                  <v-text-field placeholder="请输入电子税票号码" prepend-icon="mdi-badge-account-horizontal-outline" dense :rules="dzsphmRules" v-model="dzsphm"></v-text-field>
                </v-col>
              </v-row>
            </v-form>
          </v-card-text>
          <v-card-actions>
            <v-btn color="primary" text @click="seeWszmSl">查看参考示例</v-btn>
            <v-spacer></v-spacer>
            <v-btn color="error" text @click="canceldzsphmDialogFn">
              取消
            </v-btn>
            <v-btn color="success" text @click="ycQsGet">
              确认
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>

      <!-- 铜陵新增视频认证链接 -->
      <v-dialog  v-model="showVideolist" style="height: 300px!important;overflow: hidden!important;"  max-width="330" >
        <v-card   max-width="330" >
          <v-card-title>
            <span class="text-h6 font-weight-bold">签字链接</span>
          </v-card-title>
          <v-card-text    >
            <div style="width: 300px;height: 300px;" id="my_camera">
							<video-player v-if="showVideolist" :options="videoOptions"/>
						</div>
          </v-card-text>
         
        </v-card>
        <v-card>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn  color="primary"  @click="showVideolist=!showVideolist" >
              关闭
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-form>
  </div>
</template>
<script>
import axios from "axios";
import { formRules } from '@/common/validate-rules.js';
import { getZjList } from "@/common/getZjList";
import VideoPlayer from '../videoupload/components/videoplayer.vue'
import {http_no_response} from '@/common/http'
import { getYwdy } from "@/apis/halfDayNews";
export default {
  name: "uploads",
  components: {
    upLoad: () => import("@/components/uploads/index"),
    captureDeviceTl: () =>
      import("@/components/captureDeviceTl/captureDeviceTl"),
    zjupload: () => import("@/pages/staff/components/zjupload"),
    videoupload: () => import("@/components/uploads/video"),
    bjvideoupload: () => import("@/components/uploads/bjvideo"),
    VideoPlayer
  },
  data() {
    return {
      grInfo: JSON.parse(this.$bit.storage.getItem("_userinfo")),
      isgetList: true,
      zjlistData: [],
      isDisplay: true,
      captureDeviceTlShow: false,
      versionType: window.baseConfig.versionType,
      uploadState: false,
      //能否上传证件
      uploadEdit: true,
      //高拍仪
      http: null,
      carmerShow: false,
      dwlistData: [],
      externalDevices: null,
      camidx: "0", // "0" 代表采集文档摄像头的图像 "1" 代表采集人像摄像头的图像 "2" 代表采集第二人像摄像头的图像
      resolutionOptions: [],
      //拖拽
      dragFlag: false,
      offsetX: 0,
      offsetY: 0,
      uuid: this.$bit.uuid(),
      modulesData: {},
      //非代理业务 身份证不在上传资料中上传
      disSfz: true,
      lb: window.baseConfig.lb,
      TLSelectDialog: false,
      TLWSTSMDialog: false,
      WSTQRCode: '',
      WSTToken: '',
      //铜陵电子证照token
      authToken: '',
      TLDialog: false,
      currentItem: {},
      //铜陵拉取资料
      TLDialog1: false,
      dataList: [],
      isShowList: 1,
      selectItem: {},
      paramData: {},
      currentDataItem: {},
      dataInfoList: [],
      setDataList: [],
      //是否已经缴纳契税
      sfjnqs: null,
      formRules,
      gpyVideoSrc: `http://127.0.0.1:38088/video=stream&camidx=0&uuid=${this.$bit.uuid()}`,

      //铜陵添加一个更新签署文件的值
      sfqzqzvalue: '否',
      shenqing: false,
      ycdzspDialog: false,
      dzsphmRules: [v => !!v || '电子税票号码不能为空'],
      valid_gz: true,
      //电子税票号码
      dzsphm: '',
      // 铜陵多合一查询
      TLDialogDHY: false,
      DHYbdcdydm: '',
      DHYitems: [],
      DHYtab: 0,
      TLMultipleDzzzDialog: false,
      TLDzzzListData: [],
      TLDzzzlistSelectArr: [],
      isMultipleModel: false,
      isStaff: '',
      staffSelectDialog: false,
      multipleStaffSelectDialog: false,
      staffUserIndex: 'undefined',
      staffUserList: [],

      showqzyw:['存量房转移（买卖）','存量房抵押', '存量房最高额抵押', '存量房抵押变更' ],
      showVideolist:false,
      VideoList:[],
      showVideo:{},

      videoOptions: {
          width:280,
          height:260,
          language: 'zh-CN', // 设置语言
          muted: false, // 是否静音
          inactivityTimeout: false,
          autoplay: false,
          controls: true,
          playbackRates: [0.5, 1, 1.5, 2, 2.5],//倍速
          sources: [
              {
                  src:"",
                  type: "video/mp4",
              }
          ]
      }
    };
  },
  props: {
    //是否展示刷新和扫码上传
    refreshOrupload: {
      type: Boolean,
      default: true
    },
    zjlbData: {
      type: Array,
    },
    ywbh: {
      type: [String, Number],
    },
    uploadAble: {
      type: [Boolean, String],
      default: true,
    },
		title: {
		  type:String,
		  default: "附件资料",
		},
    notitle: {
      type: Boolean,
      default: false,
    },
    ywxlxh: {
      type: [String, Number],
      default: "",
    },
    confirm: {
      type: Object,
      default: () => {
        return {};
      },
    },
    hddy: {
      type: Object,
      default: () => {
        return {};
      },
    },
    ywdy: {
      type: Object,
      default: () => {
        return {};
      },
    },
    data: {
      type: Object,
      default: () => {
        return {};
      },
    },
    sfzupload: {
      type: Boolean,
      default: true
    },
    xczupload: {
      type: Boolean,
      default: true
    },
    needGetwszm: {
      type: Boolean,
      default: true
    },
    zjchange: {
      type: String,
      default: "",
    },
    jjjg: {
      type: String,
      default: "否",
    }
  },
  async created() {
    //铜陵多合一查询条目
    if ((this.versionType.indexOf('铜陵') >= 0||this.versionType.indexOf('延安') >= 0) && this.$bit.deviceType == 'PC') {
      this.getDHYitems()
    }
 
    //铜陵添加监听事件
    this.$eventBus.$on("dzqzqz", this.dzqsxg)
    if (this.versionType.indexOf('铜陵') >= 0) {
      this.$http.post('/jgdzqz/hqywqzzt', { ywbh: this.ywbh }).then(res => {
        if (res && res.ywsfxyqz == '是') {
          this.sfqzqzvalue = '是'
        }
        if(this.sfqzqzvalue == '是'){
          http_no_response.post('/adiAllPost/dsj-dzyq-media-wxq',{ywbh:this.ywbh}).then(res=>{
            console.log(res)
            try {
              if(res.data.data&&res.data.data.list&&res.data.data.list.length&&res.data.data.list.length>0){
                this.VideoList = res.data.data.list
                this.VideoList.forEach(item=>{
                  item.zjlj = item.videoUrl
                })
              }else{
                this.VideoLis = []
              }
            } catch (error) {
              this.VideoLis = []
            }
           
            
          })
        }
      })
    }
    console.log(8965,this.zjlbData)
    /*判断是否已经上传了完税证明*/
    this.zjlbData.forEach(v => {
      if (v.wjmc == '完税证明' && v.uploadList.length > 0) {
        this.sfjnqs = '是';
      }
    })
    if (this.ywbh && this.needGetwszm) {
      let res = await this.$api.queryDetailData({ ywbh: this.ywbh })
      this.modulesData = await this.$bit.modulesDataFn(res);
      console.log(8955665,this.data)
      if(!this.data.hd){
        this.data=this.modulesData
        console.log(8955665,this.data)
      }
      this.isStaff=this.$bit.isStaffFn(this.modulesData,this.modulesData.hd)
      if (this.modulesData.hd.sfjnwszm) {
        this.sfjnqs = this.modulesData.hd.sfjnwszm
      }
    }
    if(this.jjjg == '是'){
      this.modulesData = await this.$http.post("/v2/business/queryJjjgbaData", {ywbh:this.ywbh }, { bitload: false })
    }
    if (this.data.hd && this.data.hd.hdmc == '申请') {
      this.shenqing = true
    }
    if (this.$root.$children[0].$refs.externalDevices) {
      this.externalDevices = this.$root.$children[0].$refs.externalDevices;
    }
    //是否拉取电子证件照
    this.zjlistData = this.zjlbData;
    if (window.baseConfig.versionType.indexOf("铜陵") != -1) {
      this.isgetList = true;
    } else {
      this.isgetList = false;
    }
    this.isDisplay = this.display;
    //6.13 if判断不知道啥情况 暂时先注释
    // if (JSON.stringify(this.hddy) != "{}") {
    //   // if (
    //   //   this.hddy.llywmc.indexOf("期房") != -1 &&
    //   //   this.hddy.sjywmc.indexOf("注销") != -1
    //   // ) {
    //   //   this.uploadEdit = false;
    //   // } else {
    //   //   this.uploadEdit = this.uploadAble;
    //   // }
    // } else {
      this.uploadEdit = this.uploadAble;
    // }
    //高拍仪
    this.http = axios.create();
    this.http.interceptors.request.use(
      (config) => {
        config.headers["Content-Type"] =
          "text/plain;application/json;application/x-www-form-urlencoded; charset=UTF-8";
        if (config.method === "post") {
          config.data = JSON.stringify(config.data);
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );
    this.http.interceptors.response.use(
      async (response) => {
        let res = response.data;
        if (res.code == "0") {
          return Promise.resolve(res);
        } else {
          return Promise.reject(res);
        }
      },
      (error) => Promise.reject(error)
    );
    //启动不切边
    this.noCutPage();
  },
  watch: {
    display(nVal, oVal) {
      this.isDisplay = nVal;
    },
    zjlbData(nVal, oVal) {
      this.zjlistData = nVal;
    },
    async zjlistData(nVal, oVal) {
      if (this.isgetList) {
        if (this.modulesData.hd && this.modulesData.hd.ywxlxh == "18297" || this.ywxlxh == "18297") {
          nVal.forEach((v) => {
            if (v.wjmc == "不动产权证") {
              v.wjmc = "不动产权证+申请表";
            }
          });
          this.zjlistData = nVal;
        }
      }
      this.TLDzzzListData = this.zjlistData.filter(item => this.zjSet(item.wjmc))
      // this.TLDzzzListData.forEach(item => {
      //   console.log(item)
      //   if (item.wjmc == '不动产权证') {
      //     this.TLDzzzListData.push({
      //       ...item,
      //       wjmc: '不动产登记证明'
      //     })
      //   }
      // })
      try{
        if(this.versionType.indexOf('铜陵') != -1){
          await this.$api.getYwdy({ ywmcxh: this.modulesData.ywxh }).then(async res => {
            console.log(59662,res)
            if(res.hddy.sjywmc!='授权委托'){
                  this.TLDzzzListData.push(
                    { "uploadList": [], "sfbc": null, "wjzssxh": 1, "wjxh": 1316, "jzlb": "纸质原件", "lb": "全部", "picnum": 0, "wjmc": "出生医学证明", "wjlb": null }
                  )
                  this.TLDzzzListData.push(
                    { "uploadList": [], "sfbc": null, "wjzssxh": 2, "wjxh": 1315, "jzlb": "纸质原件", "lb": "全部", "picnum": 0, "wjmc": "中华人民共和国离婚证", "wjlb": null }
                  )
            }
            console.log(256,this.TLDzzzListData)
          })
        }
      }catch(err){
        console.log(err)
      }
    },
  },
  directives: {
    drag: (el) => {
      el.onmousedown = function (e) {
        var l;
        var t;
        //计算出元素距离上边和左边的距离（鼠标点击的位置-元素的位置）
        //这个应该能理解吧
        var disX = e.clientX - el.offsetLeft;
        var disY = e.clientY - el.offsetTop;
        document.onmousemove = function (e) {
          //鼠标要按住不松开移动才行，松开就会触发onmouseup的事件
          //计算出元素移动后的位置（鼠标位置-元素初始的disX/disY）
          l = e.clientX - disX;
          t = e.clientY - disY;
          el.style.left = l + "px";
          el.style.top = t + "px";
        };
        document.onmouseup = function (e) {
          document.onmousemove = null;
          document.onmouseup = null;
          el.style.left = l + "px";
          el.style.top = t + "px";
        };
        //取消掉H5拖拽事件
        document.ondragstart = function (ev) {
          ev.preventDefault();
        };
        document.ondragend = function (ev) {
          ev.preventDefault();
        };
      };
      //预览区域禁用鼠标右键
      try {
        el.oncontextmenu = function (e) {
          console.log("oncontextmenu");
          return false;
        };
      } catch (e) {
        return false;
      }
    },
  },
  methods: {
    uploadVideo(item){
      this.videoOptions.sources[0].src = item.videoUrl
      console.log( item.videoUrl)
      this.videoWjxh= item.userNumber
      this.showVideo = item
      this.showVideolist = true
    },
    async copy(index){
      let id = 'signUrl' + index
      var copycode = document.getElementById(id);
			copycode.select(); // 选择对象
			document.execCommand("Copy"); // 执行浏览器复制命令
			this.$message.success("链接复制成功!");
    },
    //查看完税证明参考示例
    seeWszmSl() {
      this.$hevueImgPreview({
        url: require('../../assets/完税证明示例.png'),
        mainBackground: 'rgba(0, 0, 0, .5)', // 整体背景颜色
      })
    },
    //铜陵演示拉取土地信息
    tlGetTdXx(wjmc, wjxh, index) {
      this.$http.post("/adiAllPost/dsj-dzzz-zzxz", {
        CertificateType: wjmc,
        ywbh: this.ywbh
      }).then((res) => {
        if (res.dataList) {
          //证件压缩
          this.$bit.dealImage(
            "data:image/jpeg;base64," + res.dataList[0].imgBase64,
            1400,
            (dataurl) => {
              this.$http
                .post("/file/upload", {
                  zjxh: wjxh,
                  ywbh: this.ywbh,
                  zjmc: wjmc,
                  imgdata: dataurl,
                  sjly: "大数据中心"
                })
                .then((res) => {
                  this.zjlistData[index].uploadList.push(res);
                });
            }
          );
        } else {
          this.$confirm("未找到,请手动上传.014MDX", [
            {
              text: "知道啦",
            },
          ]);
        }
      });
    },
    //启动高拍仪
    startGpy() {
      //高拍仪
      this.http = axios.create();
      this.http.interceptors.request.use(
        (config) => {
          config.headers["Content-Type"] =
            "text/plain;application/json;application/x-www-form-urlencoded; charset=UTF-8";
          if (config.method === "post") {
            config.data = JSON.stringify(config.data);
          }
          return config;
        },
        (error) => {
          return Promise.reject(error);
        }
      );
      this.http.interceptors.response.use(
        async (response) => {
          let res = response.data;
          if (res.code == "0") {
            return Promise.resolve(res);
          } else {
            return Promise.reject(res);
          }
        },
        (error) => Promise.reject(error)
      );
      //启动不切边
      this.noCutPage();
    },
    //查看登记申请表-延安
    async seeDjSqb(wjmc) {
      await this.$api.getYwdy({ ywmcxh: this.modulesData.ywxh }).then(async res => {
        let id;
        if (wjmc.indexOf('登记申请表') != -1) {
          if (res.hddy.llywmc.indexOf('存量房转移') != -1 || res.hddy.llywmc.indexOf('商品现房转移') != -1) {
            id = 52187
          } else if (res.hddy.llywmc.indexOf('存量房抵押') != -1 || res.hddy.llywmc.indexOf('商品现房抵押') != -1) {
            id = 52184
          } else {
            id = 52188
          }
        } else if (wjmc.indexOf('委托书') != -1) {
          if (res.hddy.llywmc.indexOf('商品现房转移') != -1) {
            id = 52192
          }
        }
        await this.$bit.saveFn(this.data, res.hddy, this.modulesData.ywxh, this.ywbh).then(async res1 => {
          var pdfUrl = `${window.baseConfig.baseUrl}/export/file/download?isup=1&wjxh=17&id=${id}&ywbh=${this.ywbh}&canedit=false&canbasedata=false`
          var allUrl = '/pdf-view?pdfUrl=' + encodeURIComponent(pdfUrl)
          this.$router.push(allUrl)
        })
      })
    },
    //查看登记申请书-盐城
    async seeDjSqs() {
      await this.$api.getYwdy({ ywmcxh: this.modulesData.ywxh }).then(async res => {
        let exportFileUrl = ''
        if (res.hddy.llywmc.indexOf('商品现房转移') != -1) {
          exportFileUrl = `/export/file/download?isup=1&wjxh=90&id=2720&ywbh=${this.ywbh}`
        } else if (res.hddy.llywmc.indexOf('商品现房抵押') != -1) {
          exportFileUrl = `/export/file/download?isup=1&wjxh=95&id=52188&ywbh=${this.ywbh}`
        }
        await this.$bit.saveFn(this.data, res.hddy, this.modulesData.ywxh, this.ywbh).then(async res1 => {
          var pdfUrl = `${window.baseConfig.baseUrl}${exportFileUrl}`
          var allUrl = '/pdf-view?pdfUrl=' + encodeURIComponent(pdfUrl)
          this.$router.push(allUrl)
        })
      })
    },
    videoRecord() {
      console.log(this.$refs.videoupload)
      this.$refs.videoupload[0].dialog = true
    },
    //视频录制结束后将视频路径赋值给video标签进行播放
    videoChange() {
      var file = document.getElementById('video-input').files[0];
      console.log(file)
      this.uploadMp4(file)
      var url = URL.createObjectURL(file);
      document.getElementById("video").src = url;
    },
    //点击button实现调起录制摄像头
    onVideo() {
      this.$refs.inputVideo.click();
    },
    uploadMp4(file) {
      let reader = new FileReader();
      reader.readAsDataURL(file);
      const that = this;
      reader.onload = async function () {
        that.valueUrl = this.result;
        await that.$http
          .post("/file/upload", {
            zjxh: 5291,
            ywbh: that.ywbh,
            zjmc: file.name,
            imgdata: that.valueUrl.split(",")[1],
            suffix: "mp4",
            sjly: "现场拍摄",
          })
          .then((res) => {
            // that.uoloadList.push(res);
            // that.$refs.inputer.value = "";
            that.$previewRefresh();
          });
      };
    },
    /*eslint-disable*/
    reset() {
      this.$refs.form_upload.reset();
    },
    validate() {
      let flag = true
      try {
        if(window.baseConfig.versionType.indexOf( '北海' ) >=0){
          if(!(this.modulesData.zjjg&&this.modulesData.zjjg.jgxx&&this.modulesData.zjjg.jgxx.cjjg)){
            this.zjlistData.forEach(item=>{
              if(item.wjmc=='出卖人银行卡'){
                item.sfbc = 0
              }        
              if(item.wjmc=='买受人银行卡'){
                item.sfbc = 0
              }
            })
          }
          if(this.modulesData.zjjg&&this.modulesData.zjjg.jgxx&&this.modulesData.zjjg.jgxx.zzhye&&this.modulesData.zjjg.jgxx.zzhye>0&&this.modulesData.hd.sjywmc == '存量房买卖合同注销'){
            this.zjlistData.forEach(item=>{
              if(item.wjmc=='转入方银行卡'){
                item.sfbc = 1
              }
              
            })
          }
          
        }
      } catch (error) {
        
      }
    
      this.zjlistData.forEach(item => {
        if (item.sfbc == 1 && item.uploadList.length == 0) {
          this.$message.error('请先上传' + item.wjmc + '!')
          flag = false
          return flag
        } else if (item.wjmc == '完税证明' && (this.modulesData.ywxh == '15951' || this.modulesData.ywxh == '17709') && this.versionType.indexOf('盐城') !== -1) {
          if(this.data.hd.jfjfz ){
            if( this.data.hd.jfjfz == '是'){
              if (this.sfjnqs == null) {
                this.$message.error('请选择是否已经缴纳契税!')
                return false
              }
            }
          }
        }
      })
      return flag
      // return this.$refs.form_upload.validate();
    },
    canceldzsphmDialogFn() {
      this.ycdzspDialog = false
    },
    async dzsphmDialogFn() {
      console.log(62325, this.data, this.modulesData)
      if (this.sfjnqs == '是') {
        this.ycdzspDialog = true
      }
      else {
        await this.$api.getYwdy({ ywmcxh: this.modulesData.ywxh }).then(async res => {
          this.data.hd.sfjnwszm = '否'
          await this.$bit.saveFn(this.data, res.hddy, this.modulesData.ywxh, this.ywbh).then(async res1 => {

          })
        })
      }
    },
    //盐城完税证明获取
    async ycQsGet() {
      this.ycdzspDialog = false
      if (this.$refs.form_gz.validate()) {
        await this.$http.post('/blsc/swWsxxGet', { ywbh: this.ywbh, dzsphm: this.dzsphm }, { errorHandle: false }).then(async res => {
          await this.$api.getYwdy({ ywmcxh: this.modulesData.ywxh }).then(async res => {
            this.data.hd.sfjnwszm = '是'
            await this.$bit.saveFn(this.data, res.hddy, this.modulesData.ywxh, this.ywbh).then(async res1 => {
              await this.refresh();
            })
          })
        }).catch(async err => {
          await this.$confirm('未能获取您的电子完税证明信息,请于线下窗口处理', [{
            text: '知道了',
            onPress: async () => {
              await this.$api.getYwdy({ ywmcxh: this.modulesData.ywxh }).then(async res => {
                this.sfjnqs = '否'
                this.data.hd.sfjnwszm = '否'
                await this.$bit.saveFn(this.data, res.hddy, this.modulesData.ywxh, this.ywbh).then(async res1 => {
                  await this.$router.push('/index')
                })
              })
            }
          }])
        })
      }
    },
    //扫码上传
    scanUpload() {
      this.uploadState = true
    },
    //使用高拍仪
    async highCarmer() {
      this.carmerShow = !this.carmerShow;
      if (this.carmerShow) {
        this.startGpy()
        this.gpyVideoSrc = `http://127.0.0.1:38088/video=stream&camidx=0&uuid=${this.$bit.uuid()}`
      }
    },
    //拍照
    async GrabImage(sfz = '0') {
      return new Promise((resolve, reject) => {
        let params = {
          camidx: this.camidx,
          make_uuid: "0", //是否生成UUID
          image_storage_info: {
            xdpi: "500", //图像 dpi。默认"200"。
            ydpi: "500", //图像 dpi。默认"200"。
            jpg_quality: "72", //图片质量10-100
          },
          image_process_info: {
            cut_type: sfz, //切边方式："0"不切边：即不对页面进行裁剪 "1"自动切边：主要针对文档/证件采集时，根据材料边缘进行自动裁剪 "2" 自定义切边 "3" 书刊展平：对曲面书籍进行展平处理。 该功能仅对部分型号提供支持 "4" 人脸切边：对人脸自动进行裁剪
            multi_object: "1", //是否启用多图像输出，默认不启用。当 cut_type 为"1"时，可能会裁剪出多个子图像。此时该参数指示是否同时将这些图像输出，若否，则输出最大的图像。"0"或"false"：不启用,"1"或"true"：启用
            rotate: "0", //旋转角度，必须为 90 的倍数，默认为"0"。
          },
        };
        let url = "http://127.0.0.1:38088/video=grabimage";
        this.http
          .post(url, params)
          .then((res) => {
            resolve(res);
          })
          .catch((err) => {
            reject(err);
          });
      });
    },
    //不切边
    async noCutPage() {
      let params = { cutpage: "false" };
      let url = "http://127.0.0.1:38088/param=set";
      await this.http.post(url, params, { bitload: false, errorHandle: false }).then((res) => {
        console.log(3223, res);
      });
    },
    editZj(data) {
      this.uploadState = data;
    },
    //手动刷新
    async refresh() {
      console.log(9855,this.zjlistData)
      await this.$api.getZjList({ ywbh: this.ywbh }).then((res) => {
        this.zjlistData = res.total;
        console.log(9866,this.zjlistData)
        this.$forceUpdate();
      });
    },
    //拉取电子证件照
    async getList() {
      await getZjList(this.grInfo, this.zjlistData, this.ywbh);
      await this.$api.getZjList({ ywbh: this.ywbh }).then((res) => {
        this.zjlistData = res.total;
      });
    },
    //设备上传
    captureUploadFn(e) {
      console.log("设备上传图片成功");
      this.zjlistData.forEach((val) => {
        if (val.wjxh == e.wjxh) {
          val.uploadList.push(e.res);
        }
      });
    },
    hideFn() {
      this.captureDeviceTlShow = false;
    },
    showFn() {
      this.captureDeviceTlShow = true;
    },
    //盐城电子证照
    getYCmarry(wjmc, wjxh, index, CertificateNumber = "") {
      //中介操作
      if (
        this.confirm.isJJr == "是" ||
        this.grInfo.dqdwlb.indexOf("资规") != -1 ||
        this.grInfo.dqdwlb.indexOf("住建") != -1
      ) {
        let sqr_zj = this.data.yd_ql.syq.concat(this.data.jd_ql.syq);
        //传入中介的证件号码
        // if(this.confirm.isJJr == "是"){
        //   if(wjmc.indexOf('身份证')!=-1){
        //     sqr_zj.push({
        //       zjhm:this.grInfo.zjhm,
        //       grqch:this.grInfo.grqch
        //     })
        //   }
        // }
        sqr_zj.forEach(async (v) => {
          await this.$http
            .post("/adiAllPost/dsj-dzzz-zzxz", {
              CertificateHolderCode: v.zjhm,
              CertificateHolderName: v.grqch,
              CertificateNumber: CertificateNumber, //证照编号
              CertificateType: this.zjName(wjmc),
              ywbh: this.ywbh
            })
            .then((res) => {
              if (res.dataList) {
                //可以优化部分 传入身份证号码 判断是否已经上传过类似的材料 有就不在调用上传接口
                //证件压缩
                this.$bit.dealImage(
                  "data:image/jpeg;base64," + res.dataList[0].imgBase64,
                  1400,
                  (dataurl) => {
                    this.$http
                      .post("/file/upload", {
                        zjxh: wjxh,
                        ywbh: this.ywbh,
                        zjmc: wjmc,
                        imgdata: dataurl,
                        sjly: "大数据中心"
                      })
                      .then((res) => {
                        this.zjlistData[index].uploadList.push(res);
                      });
                  }
                );
              } else {
                this.$confirm(
                  `未找到尾号${v.zjhm.substr(-4)}的证件,请手动上传.014MDX`,
                  [
                    {
                      text: "知道啦",
                    },
                  ]
                );
              }
            });
        });
      } else {
        this.$http
          .post("/adiAllPost/dsj-dzzz-zzxz", {
            CertificateHolderCode: this.grInfo.dwinfo.zjhm,
            CertificateHolderName: this.grInfo.grqch,
            CertificateNumber: CertificateNumber, //证照编号
            CertificateType: this.zjName(wjmc),
            ywbh: this.ywbh
          }).then((res) => {
            if (res.dataList) {
              //证件压缩
              this.$bit.dealImage(
                "data:image/jpeg;base64," + res.dataList[0].imgBase64,
                1400,
                (dataurl) => {
                  this.$http
                    .post("/file/upload", {
                      zjxh: wjxh,
                      ywbh: this.ywbh,
                      zjmc: wjmc,
                      imgdata: dataurl,
                      sjly: "大数据中心"
                    })
                    .then((res) => {
                      this.zjlistData[index].uploadList.push(res);
                    });
                }
              );
            } else {
              this.$confirm("未找到,请手动上传.014MDX", [
                {
                  text: "知道啦",
                },
              ]);
            }
          });
      }
    },
    //连云港电子证照
    getLYGmarry(wjmc, wjxh, index, CertificateNumber = "") {
      //中介操作
      if (
        this.confirm.isJJr == "是" ||
        this.confirm.newmm == '是' ||
        this.grInfo.dqdwlb.indexOf("资规") != -1 ||
        this.grInfo.dqdwlb.indexOf("住建") != -1
      ) {
        let sqr_zj = this.data.yd_ql.syq.concat(this.data.jd_ql.syq);
        //传入中介的证件号码
        // if(this.confirm.isJJr == "是"){
        //   if(wjmc.indexOf('身份证')!=-1){
        //     sqr_zj.push({
        //       zjhm:this.grInfo.zjhm,
        //       grqch:this.grInfo.grqch
        //     })
        //   }
        // }
        sqr_zj.forEach(async (v) => {
          await this.$http
            .post("/adiAllPost/dsj-dzzz-zzxz", {
              CertificateHolderCode: v.zjhm,
              CertificateHolderName: v.grqch,
              CertificateNumber: CertificateNumber, //证照编号
              CertificateType: this.zjName(wjmc),
              ywbh: this.ywbh
            })
            .then((res) => {
              if (res.dataList) {
                //证件压缩
                this.$bit.dealImage(
                  "data:image/jpeg;base64," + res.dataList[0].imgBase64,
                  1400,
                  (dataurl) => {
                    this.$http
                      .post("/file/upload", {
                        zjxh: wjxh,
                        ywbh: this.ywbh,
                        zjmc: wjmc,
                        imgdata: dataurl,
                        sjly: "大数据中心"
                      })
                      .then((res) => {
                        this.zjlistData[index].uploadList.push(res);
                      });
                  }
                );
              } else {
                this.$confirm(
                  `未找到尾号${v.zjhm.substr(-4)}的证件,请手动上传.014MDX`,
                  [
                    {
                      text: "知道啦",
                    },
                  ]
                );
              }
            });
        });
      } else {
        this.$http
          .post("/adiAllPost/dsj-dzzz-zzxz", {
            CertificateHolderCode: this.grInfo.dwinfo.zjhm,
            CertificateHolderName: this.grInfo.grqch,
            CertificateNumber: CertificateNumber, //证照编号
            CertificateType: this.zjName(wjmc),
            ywbh: this.ywbh
          }).then((res) => {
            if (res.dataList) {
              //证件压缩
              this.$bit.dealImage(
                "data:image/jpeg;base64," + res.dataList[0].imgBase64,
                1400,
                (dataurl) => {
                  this.$http
                    .post("/file/upload", {
                      zjxh: wjxh,
                      ywbh: this.ywbh,
                      zjmc: wjmc,
                      imgdata: dataurl,
                      sjly: "大数据中心"
                    })
                    .then((res) => {
                      this.zjlistData[index].uploadList.push(res);
                    });
                }
              );
            } else {
              this.$confirm("未找到,请手动上传.014MDX", [
                {
                  text: "知道啦",
                },
              ]);
            }
          });
      }
    },
    openTLDialog(wjmc, wjxh, index) {
      this.isMultipleModel = false
      this.currentItem = {
        wjmc,
        wjxh,
        index
      }
      this.TLSelectDialog = true
    },
    tlsmq() {
      this.TLSelectDialog = false
      this.TLDialog = true
    },
    wstsm(str) {
      if (str == 'multiple') {
        this.isMultipleModel = true
      }
      console.log(122554,this.isStaff)
      if (this.isStaff == '是') {
        this.staffUserList = []
        console.log(48566,this.data)
        if (this.data.yd_gr.length > 0) {
          this.data.yd_gr.forEach(item => {
            if (item.zjhm && item.grqch && !this.staffUserList.some(i => i.zjhm == item.zjhm && i.grqch == item.grqch)) {
              this.staffUserList.push({
                grqch: item.grqch,
                zjhm: item.zjhm,
              })
            }
          })
        }
        if (this.data.jd_gr.length > 0) {
          this.data.jd_gr.forEach(item => {
            if (item.zjhm && item.grqch && !this.staffUserList.some(i => i.zjhm == item.zjhm && i.grqch == item.grqch)) {
              this.staffUserList.push({
                grqch: item.grqch,
                zjhm: item.zjhm,
              })
            }
          })
        }
        //添加代理人
        if (this.data.zjr.length > 0) {
          this.data.zjr.forEach(item => {
            if (item.zjhm && item.grqch && !this.staffUserList.some(i => i.zjhm == item.zjhm && i.grqch == item.grqch)) {
              this.staffUserList.push({
                grqch: item.grqch,
                zjhm: item.zjhm,
              })
            }
          })
        }
        if (this.isMultipleModel) {
          if (this.TLDzzzlistSelectArr.length == 0) {
            this.$message.error('请选择要获取的证件名称！')
            return
          }
          this.multipleStaffSelectDialog = true
        } else {
          this.staffSelectDialog = true
        }
      } else {
        if (this.isMultipleModel) {
          if (this.TLDzzzlistSelectArr.length == 0) {
            this.$message.error('请选择要获取的证件名称！')
            return
          }
          this.getWSTQRCode()
        } else {
          this.TLSelectDialog = false
          this.getWSTQRCode()
        }
      }
    },
    wstStaffSm() {
      if (this.staffUserIndex == 'undefined') {
        this.$message.error('请选择用户!')
        return
      }
      this.staffSelectDialog = false
      this.$http.post('/adiAllPost/dsj-dzzz-wstUnAuthToken', {
        useMobileTerminal: "false",
        CertificateType: this.zjName(this.currentItem.wjmc),
        userName: this.staffUserList[this.staffUserIndex].grqch,
        userNumber: this.staffUserList[this.staffUserIndex].zjhm,
        wstLoginToken:localStorage.getItem('_wstToken')?localStorage.getItem('_wstToken'):''
      }).then(res => {
        this.WSTQRCode = "data:image/jpeg;base64," + res.qrCode
        this.WSTToken = res.token
        this.TLWSTSMDialog = true
      })
    },
    wstMultipleStaffSm() {
      if (this.staffUserIndex == 'undefined') {
        this.$message.error('请选择用户!')
        return
      }
      this.multipleStaffSelectDialog = false
      this.$http.post('/adiAllPost/dsj-dzzz-wstUnAuthToken', {
        useMobileTerminal: "false",
        CertificateType: this.TLDzzzlistSelectArr.join(','),
        userName: this.staffUserList[this.staffUserIndex].grqch,
        userNumber: this.staffUserList[this.staffUserIndex].zjhm,
        wstLoginToken:localStorage.getItem('_wstToken')?localStorage.getItem('_wstToken'):''
      }).then(res => {
        this.WSTQRCode = "data:image/jpeg;base64," + res.qrCode
        this.WSTToken = res.token
        this.TLWSTSMDialog = true
      })
    },
    getWSTQRCode() {
      this.$http.post('/adiAllPost/dsj-dzzz-wstUnAuthToken', {
        useMobileTerminal: "false",
        CertificateType: this.isMultipleModel ? this.TLDzzzlistSelectArr.join(',') : this.zjName(this.currentItem.wjmc),
        userName: this.isStaff == '是' ? this.staffUserList[this.staffUserIndex].grqch : this.grInfo.grqch,
        userNumber: this.isStaff == '是' ? this.staffUserList[this.staffUserIndex].zjhm : this.grInfo.zjhm,
        wstLoginToken:localStorage.getItem('_wstToken')?localStorage.getItem('_wstToken'):''
      }).then(res => {
        this.WSTQRCode = "data:image/jpeg;base64," + res.qrCode
        this.WSTToken = res.token
        this.TLWSTSMDialog = true
      })
    },
    TLdownload() {
      this.$http.post(this.isMultipleModel ? '/adiAllPost/dsj-dzzz-zzxzList' : '/adiAllPost/dsj-dzzz-zzxz', {
        CertificateType: this.isMultipleModel ? this.TLDzzzlistSelectArr.join(',') : this.zjName(this.currentItem.wjmc),
        authToken: this.WSTToken,
        ywbh: this.ywbh,
        wstLoginToken:localStorage.getItem('_wstToken')?localStorage.getItem('_wstToken'):''
      }).then(res => {
        if (this.isMultipleModel) {
          if (res.dataList) {
            res.dataList.forEach((getedFile, getFileIndex) => {
              if ( getedFile.certificateType == '出生医学证明' || getedFile.certificateType == '中华人民共和国离婚证') {
                let str = getedFile.certificateType == getedFile.certificateType == '出生医学证明' ? "其他涉税资料" : '婚姻证明'
                let zj = this.zjlistData.filter(item => item.wjmc == str)[0]
                let index = this.zjlistData.findIndex(item => item.wjmc == str)
                if (getedFile.format == 'pdf') {
                  this.$http
                    .post("/file/upload", {
                      zjxh: zj.wjxh,
                      ywbh: this.ywbh,
                      zjmc: zj.wjmc,
                      imgdata: getedFile.fileBase64,
                      sjly: "大数据中心",
                      suffix: "pdf"
                    })
                    .then((res1) => {
                      this.zjlistData[index].uploadList.push(res1);
                      this.TLMultipleDzzzDialog = false
                      if (getFileIndex == res.dataList.length - 1) {
                        this.isMultipleModel = false
                        this.TLWSTSMDialog = false
                      }
                      this.TLDzzzlistSelectArr = []
                      this.TLDialog = false
                    });
                } else {
                  //证件压缩
                  this.$bit.dealImage(
                    "data:image/jpeg;base64," + getedFile.fileBase64,
                    1400,
                    (dataurl) => {
                      this.$http
                        .post("/file/upload", {
                          zjxh: zj.wjxh,
                          ywbh: this.ywbh,
                          zjmc: zj.wjmc,
                          imgdata: dataurl,
                          sjly: "大数据中心"
                        })
                        .then((res2) => {
                          this.zjlistData[index].uploadList.push(res2);
                          this.TLMultipleDzzzDialog = false
                          if (getFileIndex == res.dataList.length - 1) {
                            this.isMultipleModel = false
                            this.TLWSTSMDialog = false
                          }
                          this.TLDzzzlistSelectArr = []
                          this.TLDialog = false
                        });
                    }
                  )
                }
              } else {
                this.zjlistData.forEach((zj, zjIndex) => {
                  if (this.zjName(zj.wjmc) == getedFile.certificateType) {
                    if (getedFile.format == 'pdf') {
                      this.$http
                        .post("/file/upload", {
                          zjxh: zj.wjxh,
                          ywbh: this.ywbh,
                          zjmc: zj.wjmc,
                          imgdata: getedFile.fileBase64,
                          sjly: "大数据中心",
                          suffix: "pdf"
                        })
                        .then((res3) => {
                          this.zjlistData[zjIndex].uploadList.push(res3);
                          this.TLMultipleDzzzDialog = false
                          if (getFileIndex == res.dataList.length - 1) {
                            this.isMultipleModel = false
                            this.TLWSTSMDialog = false
                          }
                          this.TLDzzzlistSelectArr = []
                          this.TLDialog = false
                        });
                    } else {
                      //证件压缩
                      this.$bit.dealImage(
                        "data:image/jpeg;base64," + getedFile.fileBase64,
                        1400,
                        (dataurl) => {
                          this.$http
                            .post("/file/upload", {
                              zjxh: zj.wjxh,
                              ywbh: this.ywbh,
                              zjmc: zj.wjmc,
                              imgdata: dataurl,
                              sjly: "大数据中心"
                            })
                            .then((res4) => {
                              this.zjlistData[zjIndex].uploadList.push(res4);
                              this.TLMultipleDzzzDialog = false
                              if (getFileIndex == res.dataList.length - 1) {
                                this.isMultipleModel = false
                                this.TLWSTSMDialog = false
                              }
                              this.TLDzzzlistSelectArr = []
                              this.TLDialog = false
                            });
                        }
                      )
                    }
                  }
                })
              }
            })
            this.$confirm(res.msg, [
              {
                text: "知道啦",
              },
            ]);
          } else {
            this.$confirm("未找到,请手动上传.014MDX", [
              {
                text: "知道啦",
              },
            ]);
          }
        } else {
          if (res.dataList) {
            if (this.currentItem.wjmc == '中华人民共和国离婚证') {
              if (res.dataList[0].format == 'pdf') {
                this.$http
                  .post("/file/upload", {
                    zjxh: this.currentItem.wjxh,
                    ywbh: this.ywbh,
                    zjmc: '婚姻证明',
                    imgdata: res.dataList[0].imgBase64,
                    sjly: "大数据中心",
                    suffix: "pdf"
                  })
                  .then((res) => {
                    this.zjlistData[this.currentItem.index].uploadList.push(res);
                    this.currentItem = {}
                    this.WSTToken = ''
                    this.TLWSTSMDialog = false
                    this.TLMultipleDzzzDialog = false
                  });
              } else {
                //证件压缩
                this.$bit.dealImage(
                  "data:image/jpeg;base64," + res.dataList[0].imgBase64,
                  1400,
                  (dataurl) => {
                    this.$http
                      .post("/file/upload", {
                        zjxh: this.currentItem.wjxh,
                        ywbh: this.ywbh,
                        zjmc: '婚姻证明',
                        imgdata: dataurl,
                        sjly: "大数据中心"
                      })
                      .then((res) => {
                        this.zjlistData[this.currentItem.index].uploadList.push(res);
                        this.currentItem = {}
                        this.WSTToken = ''
                        this.TLWSTSMDialog = false
                        this.TLMultipleDzzzDialog = false
                      });
                  }
                )
              }
            } else {
              if (res.dataList[0].format == 'pdf') {
                this.$http
                  .post("/file/upload", {
                    zjxh: this.currentItem.wjxh,
                    ywbh: this.ywbh,
                    zjmc: this.currentItem.wjmc,
                    imgdata: res.dataList[0].imgBase64,
                    sjly: "大数据中心",
                    suffix: "pdf"
                  })
                  .then((res) => {
                    this.zjlistData[this.currentItem.index].uploadList.push(res);
                    this.currentItem = {}
                    this.WSTToken = ''
                    this.TLWSTSMDialog = false
                  });
              } else {
                //证件压缩
                this.$bit.dealImage(
                  "data:image/jpeg;base64," + res.dataList[0].imgBase64,
                  1400,
                  (dataurl) => {
                    this.$http
                      .post("/file/upload", {
                        zjxh: this.currentItem.wjxh,
                        ywbh: this.ywbh,
                        zjmc: this.currentItem.wjmc,
                        imgdata: dataurl,
                        sjly: "大数据中心"
                      })
                      .then((res) => {
                        this.zjlistData[this.currentItem.index].uploadList.push(res);
                        this.currentItem = {}
                        this.WSTToken = ''
                        this.TLWSTSMDialog = false
                      });
                  }
                )
              }
            }
            this.$confirm(res.msg, [
              {
                text: "知道啦",
              },
            ]);
          } else {
            this.$confirm("未找到,请手动上传.014MDX", [
              {
                text: "知道啦",
              },
            ]);
          }
        }
      })
    },
    //铜陵批量获取电子证照
    getMultipleTLDzzz(token,accessToken='') {
      if (!token) {
        this.$message.error('请输入token!')
        return
      }
      this.$http.post('/adiAllPost/dsj-dzzz-zzxzList', {
        CertificateType: this.TLDzzzlistSelectArr.join(','),
        authToken: token,
        accessToken:accessToken,
        ywbh: this.ywbh,
        wstLoginToken:localStorage.getItem('_wstToken')?localStorage.getItem('_wstToken'):''
      }).then(res => {
        if (res.dataList) {
          res.dataList.forEach(getedFile => {
            if (getedFile.certificateType == '出生医学证明' || getedFile.certificateType == '中华人民共和国离婚证') {
              let str = getedFile.certificateType == getedFile.certificateType == '出生医学证明' ? "其他涉税资料" : '婚姻证明'
              let zj = this.zjlistData.filter(item => item.wjmc == str)[0]
              let index = this.zjlistData.findIndex(item => item.wjmc == str)
              if (getedFile.format == 'pdf') {
                this.$http
                  .post("/file/upload", {
                    zjxh: zj.wjxh,
                    ywbh: this.ywbh,
                    zjmc: zj.wjmc,
                    imgdata: getedFile.fileBase64,
                    sjly: "大数据中心",
                    suffix: "pdf"
                  })
                  .then((res1) => {
                    this.zjlistData[index].uploadList.push(res1);
                    this.TLMultipleDzzzDialog = false
                    if (getFileIndex == res.dataList.length - 1) {
                      this.isMultipleModel = false
                      this.TLDialog = false
                    }
                    this.TLDzzzlistSelectArr = []
                    this.TLDialog = false
                  });
              } else {
                //证件压缩
                this.$bit.dealImage(
                  "data:image/jpeg;base64," + getedFile.fileBase64,
                  1400,
                  (dataurl) => {
                    this.$http
                      .post("/file/upload", {
                        zjxh: zj.wjxh,
                        ywbh: this.ywbh,
                        zjmc: zj.wjmc,
                        imgdata: dataurl,
                        sjly: "大数据中心"
                      })
                      .then((res2) => {
                        this.zjlistData[index].uploadList.push(res2);
                        this.TLMultipleDzzzDialog = false
                        if (getFileIndex == res.dataList.length - 1) {
                          this.isMultipleModel = false
                          this.TLDialog = false
                        }
                        this.TLDzzzlistSelectArr = []
                        this.TLDialog = false
                      });
                  }
                )
              }
            } else {
              this.zjlistData.forEach((zj, zjIndex) => {
                if (this.zjName(zj.wjmc) == getedFile.certificateType) {
                  if (getedFile.format == 'pdf') {
                    this.$http
                      .post("/file/upload", {
                        zjxh: zj.wjxh,
                        ywbh: this.ywbh,
                        zjmc: zj.wjmc,
                        imgdata: getedFile.fileBase64,
                        sjly: "大数据中心",
                        suffix: "pdf"
                      })
                      .then((res3) => {
                        this.zjlistData[zjIndex].uploadList.push(res3);
                        this.TLMultipleDzzzDialog = false
                        if (getFileIndex == res.dataList.length - 1) {
                          this.isMultipleModel = false
                          this.TLDialog = false
                        }
                        this.TLDzzzlistSelectArr = []
                        this.TLDialog = false
                      });
                  } else {
                    //证件压缩
                    this.$bit.dealImage(
                      "data:image/jpeg;base64," + getedFile.fileBase64,
                      1400,
                      (dataurl) => {
                        this.$http
                          .post("/file/upload", {
                            zjxh: zj.wjxh,
                            ywbh: this.ywbh,
                            zjmc: zj.wjmc,
                            imgdata: dataurl,
                            sjly: "大数据中心"
                          })
                          .then((res4) => {
                            this.zjlistData[zjIndex].uploadList.push(res4);
                            this.TLMultipleDzzzDialog = false
                            if (getFileIndex == res.dataList.length - 1) {
                              this.isMultipleModel = false
                              this.TLDialog = false
                            }
                            this.TLDzzzlistSelectArr = []
                            this.TLDialog = false
                          });
                      }
                    )
                  }
                }
              })
            }
          })
          this.$confirm(res.msg, [
            {
              text: "知道啦",
            },
          ]);
        } else {
          this.$confirm("未找到,请手动上传.014MDX", [
            {
              text: "知道啦",
            },
          ]);
        }
      })
    },
    //铜陵人脸识别批量获取电子证照
    getMultipleTLDzzzByFace() {
      if (this.TLDzzzlistSelectArr.length == 0) {
        this.$message.error('请选择要获取的证件名称！')
        return
      }
      window.bitPlugins.dzzz(this.TLDzzzlistSelectArr.join(',')).then(res => {
        this.getMultipleTLDzzz(res.token,res.accessToken)
      })
    },
    //铜陵人扫码枪批量获取电子证照
    getMultipleTLDzzzByToken() {
      if (this.TLDzzzlistSelectArr.length == 0) {
        this.$message.error('请选择要获取的证件名称！')
        return
      }
      this.TLDialog = true
      this.isMultipleModel = true
    },
    // 铜陵人脸识别获取电子证照
    renlian(wjmc, wjxh, index) {
      window.bitPlugins.dzzz(this.zjName(wjmc)).then(res => {
        this.$http.post('/adiAllPost/dsj-dzzz-authTokenZzxz', {
          CertificateType: this.zjName(wjmc),
          token: res.token,
          accessToken: res.accessToken,
          fvtoken: res.fvtoken,
          ywbh: thihs.ywbh,
          wstLoginToken:localStorage.getItem('_wstToken')?localStorage.getItem('_wstToken'):''  
        }).then(res => {
          if (res.dataList) {
            if (res.dataList[0].format == 'pdf') {
              this.$http
                .post("/file/upload", {
                  zjxh: wjxh,
                  ywbh: this.ywbh,
                  zjmc: wjmc,
                  imgdata: res.dataList[0].imgBase64,
                  sjly: "大数据中心",
                  suffix: "pdf"
                })
                .then((res) => {
                  this.zjlistData[index].uploadList.push(res);
                });
            } else {
              //证件压缩
              this.$bit.dealImage(
                "data:image/jpeg;base64," + res.dataList[0].imgBase64,
                1400,
                (dataurl) => {
                  this.$http
                    .post("/file/upload", {
                      zjxh: wjxh,
                      ywbh: this.ywbh,
                      zjmc: wjmc,
                      imgdata: dataurl,
                      sjly: "大数据中心"
                    })
                    .then((res) => {
                      this.zjlistData[index].uploadList.push(res);
                    });
                }
              )
            }
          } else {
            this.$confirm("未找到,请手动上传.014MDX", [
              {
                text: "知道啦",
              },
            ]);
          }
        })
      })
    },
    //铜陵电子证照
    getTLmarry() {
      let token = ''
      if (this.authToken.indexOf('/wst/') != -1) {
        token = this.authToken.split('/wst/')[1]
      } else {
        token = this.authToken
      }
      this.$http.post('/adiAllPost/dsj-dzzz-zzxz', {
        CertificateType: this.zjName(this.currentItem.wjmc),
        CertificateHolderName: this.grInfo.grqch,
        authToken: token,
        ywbh: this.ywbh
      }).then(async res => {
        if (res.dataList) {
          if (this.currentItem.wjmc == '中华人民共和国离婚证') {
            if (res.dataList[0].format == 'pdf') {
              this.$http
                .post("/file/upload", {
                  zjxh: this.currentItem.wjxh,
                  ywbh: this.ywbh,
                  zjmc: '婚姻证明',
                  imgdata: res.dataList[0].imgBase64,
                  sjly: "大数据中心",
                  suffix: "pdf"
                })
                .then((res) => {
                  this.zjlistData[this.currentItem.index].uploadList.push(res);
                  this.currentItem = {}
                  this.WSTToken = ''
                  this.TLWSTSMDialog = false
                });
            } else {
              //证件压缩
              this.$bit.dealImage(
                "data:image/jpeg;base64," + res.dataList[0].imgBase64,
                1400,
                (dataurl) => {
                  this.$http
                    .post("/file/upload", {
                      zjxh: this.currentItem.wjxh,
                      ywbh: this.ywbh,
                      zjmc: '婚姻证明',
                      imgdata: dataurl,
                      sjly: "大数据中心"
                    })
                    .then((res) => {
                      this.zjlistData[this.currentItem.index].uploadList.push(res);
                      this.currentItem = {}
                      this.WSTToken = ''
                      this.TLWSTSMDialog = false
                    });
                }
              )
            }
          } else {
            if (res.dataList[0].format == 'pdf') {
              this.$http
                .post("/file/upload", {
                  zjxh: this.currentItem.wjxh,
                  ywbh: this.ywbh,
                  zjmc: this.currentItem.wjmc,
                  imgdata: res.dataList[0].imgBase64,
                  sjly: "大数据中心",
                  suffix: "pdf"
                })
                .then((res) => {
                  this.zjlistData[this.currentItem.index].uploadList.push(res);
                  this.currentItem = {}
                  this.WSTToken = ''
                  this.TLWSTSMDialog = false
                });
            } else {
              //证件压缩
              this.$bit.dealImage(
                "data:image/jpeg;base64," + res.dataList[0].imgBase64,
                1400,
                (dataurl) => {
                  this.$http
                    .post("/file/upload", {
                      zjxh: this.currentItem.wjxh,
                      ywbh: this.ywbh,
                      zjmc: this.currentItem.wjmc,
                      imgdata: dataurl,
                      sjly: "大数据中心"
                    })
                    .then((res) => {
                      this.zjlistData[this.currentItem.index].uploadList.push(res);
                      this.currentItem = {}
                      this.WSTToken = ''
                      this.TLWSTSMDialog = false
                    });
                }
              )
            }
          }
        } else {
          this.currentItem = {}
          this.authToken = ''
          this.TLDialog = false
          this.$confirm("未找到,请手动上传.014MDX", [
            {
              text: "知道啦",
            },
          ]);
        }
      })
    },
    //铜陵多合一查询
    openDHYDialog(wjmc, wjxh, index) {
      this.currentDataItem = {
        wjmc,
        wjxh,
        index
      }
      this.TLDialogDHY = true
    },
    getDHYdata() {
      if (this.DHYbdcdydm) {
        this.$http.post("/adiAllPost/dsj-dchy-dchyInfo", {
          bdcdyh: this.DHYbdcdydm,
          code: this.DHYitems[this.DHYtab].code
        }).then(res => {
          let arr = []
          for (let i in res.dataInfo) {
            arr.push({
              key: i,
              value: res.dataInfo[i]
            })
          }
          res.dataInfo = arr
          this.DHYitems[this.DHYtab].data = res
          this.DHYitems[this.DHYtab].hasGotData = true
        })
      } else {
        this.$message.error('请输入不动产单元号！')
      }
    },
    DHYtabChange() {
      if (!this.DHYitems[this.DHYtab].hasGotData && this.DHYbdcdydm) {
        this.getDHYdata()
      }
    },
    getDHYitems() {
      this.$http.post("/adiAllPost/dsj-dchy-paramsName", {}).then(res => {
        this.DHYitems = res.InfaceInfos.map(item => {
          item.data = {}
          item.hasGotData = false
          return item
        })
      })
    },
    openFile(path) {
      window.open(path)
    },
    link(item) {
      this.$http.post("/adiAllPost/dsj-dchy-downDchyFile", {
        path: item.path
      }).then(res => {
        console.log(res)
        if (res.format == 'pdf') {
          this.$http
            .post("/file/upload", {
              zjxh: this.currentDataItem.wjxh,
              ywbh: this.ywbh,
              zjmc: this.currentDataItem.wjmc,
              imgdata: res.fileBase64,
              sjly: "大数据中心",
              suffix: "pdf"
            })
            .then((res) => {
              this.zjlistData[this.currentDataItem.index].uploadList.push(res);
              this.currentDataItem = {}
              this.$forceUpdate()
              this.$message.success('关联成功')
            });
        } else {
          this.$http
            .post("/file/upload", {
              zjxh: this.currentDataItem.wjxh,
              ywbh: this.ywbh,
              zjmc: this.currentDataItem.wjmc,
              imgdata: res.fileBase64,
              sjly: "大数据中心"
            })
            .then((res) => {
              this.zjlistData[this.currentDataItem.index].uploadList.push(res);
              this.currentDataItem = {}
              this.$forceUpdate()
              this.$message.success('关联成功')
            });
        }
      })
    },
    // 铜陵获取资料列表
    getDataList(wjmc, wjxh, index) {
      this.currentDataItem = {
        wjmc,
        wjxh,
        index
      }
      this.$api.getAdi('dsj-dzzz-hqsyjkxx').then(res => {
        this.dataList = res.data
        this.TLDialog1 = true
      })
    },
    onRenXiangChange(event) {
      let reader = new FileReader();
      reader.readAsDataURL(event.target.files[0]);
      const that = this;
      reader.onload = async function () {
        that.paramData['imgBase64_file'] = this.result.split(',')[1]
      }
    },
    // 铜陵拉取资料列表选择后输入对应参数
    setParams(item) {
      for (let key in item) {
        if (key == 'certificateType') {
          this.paramData[key] = item[key]
        } else {
          this.paramData[key] = ''
        }
      }
      this.selectItem = item
      this.isShowList = 2
    },
    getDataDetali() {
      this.$api.getAdi('dsj-dzzz-hqdzzz-post', { ...this.paramData,ywbh:this.ywbh, adiMethod: 'post' }).then(res => {
        if (res.dataList) {
          this.dataInfoList = res.dataInfoList
          this.setDataList = res.dataList
          this.isShowList = 3
        } else {
          this.TLDialog1 = false
          this.currentDataItem = {}
          this.dataList = []
          this.isShowList = 1
          this.selectItem = {}
          this.paramData = {}
          this.$confirm("未找到,请手动上传.014MDX", [
            {
              text: "知道啦",
            },
          ]);
        }
      })
    },
    setDataDetail() {
      if (this.setDataList) {
        let curIndex = 0
        this.setDataList.forEach((item, index) => {
          if (item.format == 'pdf') {
            this.$http
              .post("/file/upload", {
                zjxh: this.currentDataItem.wjxh,
                ywbh: this.ywbh,
                zjmc: this.currentDataItem.wjmc,
                imgdata: item.fileBase64,
                sjly: "大数据中心",
                suffix: "pdf"
              })
              .then((res) => {
                curIndex = index
                this.zjlistData[this.currentDataItem.index].uploadList.push(res);
                if (curIndex == this.setDataList.length - 1) {
                  this.TLDialog1 = false
                  this.currentDataItem = {}
                  this.dataList = []
                  this.isShowList = 1
                  this.selectItem = {}
                  this.paramData = {}
                  this.setDataList = []
                }
                this.$forceUpdate()
              });
          } else {
            this.$http
              .post("/file/upload", {
                zjxh: this.currentDataItem.wjxh,
                ywbh: this.ywbh,
                zjmc: this.currentDataItem.wjmc,
                imgdata: item.fileBase64,
                sjly: "大数据中心"
              })
              .then((res) => {
                curIndex = index
                this.zjlistData[this.currentDataItem.index].uploadList.push(res);
                if (curIndex == this.setDataList.length - 1) {
                  this.TLDialog1 = false
                  this.currentDataItem = {}
                  this.dataList = []
                  this.isShowList = 1
                  this.selectItem = {}
                  this.paramData = {}
                  this.setDataList = []
                }
                this.$forceUpdate()
              });
          }
        })
      }
    },
    //拉取电子证照配置
    zjSet(wjmc) {
      //上传清单所需材料名称
      let wjmcList = [
        "婚姻证明",
        "营业执照",
        "不动产登记证明",
        "建设工程规划许可证",
        "开发企业资质证书",
        "建设工程施工许可证",
        "土地使用权证书",
        "不动产权证",
        "身份证",
        "户口簿"
      ];
      if (wjmcList.indexOf(wjmc) !== -1||(wjmc.indexOf('身份证')!==-1)) {
        return true;
      } else {
        return false;
      }
    },
    //传递参数名称
    zjName(wjmc) {
      if (this.versionType.indexOf('铜陵') != -1) {
        if(wjmc.indexOf("身份证")!==-1){
          return "中华人民共和国居民身份证";
        }else{
          switch (wjmc) {
            case "婚姻证明":
              return "婚姻登记电子证照";
            case "营业执照":
              return "营业执照";
            case "建设工程规划许可证":
              return "建设工程规划许可证";
            case "开发企业资质证书":
              return "中华人民共和国房地产开发企业资质证书";
            case "建设工程施工许可证":
              return "中华人民共和国建筑工程施工许可证";
            case "土地使用权证书":
              return "不动产权证书";
            case "不动产权证":
              return "不动产权证书";
            case "身份证":
              return "中华人民共和国居民身份证";
            case "户口簿":
              return "居民户口簿"
            case "不动产登记证明":
              return "不动产登记证明"
            case "出生医学证明":
              return "出生医学证明"
            case "中华人民共和国离婚证":
              return "中华人民共和国离婚证"
          }
        }
      } else {
        switch (wjmc) {
          case "婚姻证明":
            return "婚姻登记电子证照";
          case "营业执照":
            return "营业执照";
          case "建设工程规划许可证":
            return "建设工程规划许可证";
          case "开发企业资质证书":
            return "中华人民共和国房地产开发企业资质证书";
          case "建设工程施工许可证":
            return "中华人民共和国建筑工程施工许可证";
          case "土地使用权证书":
            return "不动产权证书";
          case "不动产权证":
            return "不动产权证书";
          case "身份证":
            return "中华人民共和国居民身份证";
          case "户口簿":
            return "居民户口簿"
        }
      }
    },
    //非代理业务 身份证不在上传资料中上传
    zjEdit(wjmc) {
      if (wjmc.indexOf("身份证") != -1 && this.versionType.indexOf('铜陵') == -1) {
        if (
          this.$bit.isAgentFn(this.modulesData) == "否" &&
          this.$bit.isMiddlemanFn(this.modulesData) == "否"
        ) {
          this.disSfz = false;
        } else {
          this.disSfz = true;
        }
        return this.disSfz
      } else {
        return true
      }
    },
    //上次栏 旁边提示信息
    zjTitle(wjmc) {
      if (wjmc.indexOf("现场照") != -1) {
        return '自动获取,无需上传'
      } else if (wjmc.indexOf("购房发票") != -1 || wjmc.indexOf("销售发票") != -1) {
        return '请上传/拍摄完整清晰发票'
      } else {
        return false
      }
    },
    //获取税票
    async getWsxxFn() {
      await this.$http.post('/blsc/swWsxxGet', { ywbh: this.ywbh }).then(async res => {
        await this.refresh();
      })
    },

    gxqzqzwj() {
      this.$confirm('是否需要下载已签署完成的电子签名签章文件？', [
        {
          text: '取消', onPress: async () => {

          }
        },
        {
          text: '确定', onPress: async () => {
            this.$loading.show()
            this.$bit.qzqzzt(this.ywbh, () => {
              this.$confirm('下载电子签名签章文件成功!', [{ text: '确定', onPress: async () => { this.$emit('dzqmqz') } }])
            })

          }
        },
      ])

    },
    dzqsxg(e) {
      this.sfqzqzvalue = e
    }
  },
};
</script>
<style scoped>
.zj-title {
  padding: 0 10px;
  color: #999;
}
.DHYtitle {
  padding: 10px 0;
  text-align: center;
  width: 100%;
  font-size: 16px;
  background-color: red;
  font-weight: bold;
  margin-bottom: 0;
  margin-top: 20px;
  color: #000;
}
.divider {
  font-weight: normal;
  background-color: #fff;
  border: 1px solid #ccc;
  margin-top: 0px;
}
.DHYitem {
  height: 100px;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  border: 1px solid #ccc;
  font-size: 17px;
  color: #000;
}
.border-left-none {
  border-left: 0;
}
.bgc {
  background-color: #f5f5db;
}
.DHYitemfile {
  padding: 10px 0 !important;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 16px;
  border: 1px solid #ccc;
  color: #000;
}
.checkbox-container {
  justify-content: flex-start !important;
}
</style>
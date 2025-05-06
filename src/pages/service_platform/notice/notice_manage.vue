<template>
  <div>
    <bit-input label="标题" v-model="form.zgmc" style="width:80%;margin:auto;" :disabled="!isDis?true:false"></bit-input>
    <bit-input label="类别" v-model="form.zglb" style="width:80%;margin:auto;" :disabled="!isDis?true:false"></bit-input>
    <!-- <bit-select noDefault label="信息类别" v-model="form.zglb" :items="sjlbArr" style="width:80%;margin:auto;"></bit-select> -->
    <quill-editor ref="QuillEditor" v-model="form.zgnr" :disabled="!isDis?true:false" :options="editorOption" style="width:80%;height:600px;margin:auto;margin-bottom:80px;margin-top:20px" />
    <v-col class="d-flex justify-space-around" cols="12">
      <template v-if="btnShow">
        <v-btn color="primary" @click="submit" v-if="ywbh&&isDis&&isSubmit">
          提交
        </v-btn>
        <v-btn color="primary" @click="save" v-if="!ywbh">
          保存
        </v-btn>
        <v-btn color="primary" @click="deleteFn"  v-if="ywbh&&isDis&&isSubmit">
          删除
        </v-btn>
        <v-btn color="primary" @click="submit"  v-if="ywbh&&!isDis&&!isSubmit">
          审核
        </v-btn>
        <v-btn color="primary" @click="back"  v-if="ywbh&&!isDis&&!isSubmit">
          回退
        </v-btn>
      </template>
    </v-col>
  </div>
</template>
<script>
import { quillEditor } from 'vue-quill-editor'
import '@/assets/quill.snow.css'
import Quill from 'quill'
// 自定义链接格式处理
const Link = Quill.import('formats/link')
class NewWindowLink extends Link {
  static create(value) {
    const node = super.create(value)
    node.setAttribute('target', '_blank')
    node.setAttribute('rel', 'noopener noreferrer') // 安全优化
    return node
  }
}
Quill.register(NewWindowLink, true)
const toolbarOptions = [
  ['bold', 'italic', 'underline', 'strike'],        // 加粗，斜体，下划线，删除线
  ['blockquote', 'code-block'],                      //引用，代码块
  [{ 'header': 1 }, { 'header': 2 }],               // 几级标题
  [{ 'list': 'ordered' }, { 'list': 'bullet' }],     // 有序列表，无序列表
  [{ 'script': 'sub' }, { 'script': 'super' }],      // 下角标，上角标
  [{ 'indent': '-1' }, { 'indent': '+1' }],          // 缩进
  [{ 'direction': 'rtl' }],                         // 文字输入方向
  [{ 'size': ['small', false, 'large', 'huge'] }],  // 字体大小
  [{ 'header': [1, 2, 3, 4, 5, 6, false] }],// 标题
  [{ 'color': [] }, { 'background': [] }],          // 颜色选择
  [{ 'align': [] }], // 居中
  ['clean'],                                       // 清除样式,
  ['link', 'image'],  // 上传图片、上传视频
]
// toolbar标题
const titleConfig = [
  { Choice: '.ql-insertMetric', title: '跳转配置' },
  { Choice: '.ql-bold', title: '加粗' },
  { Choice: '.ql-italic', title: '斜体' },
  { Choice: '.ql-underline', title: '下划线' },
  { Choice: '.ql-header', title: '段落格式' },
  { Choice: '.ql-strike', title: '删除线' },
  { Choice: '.ql-blockquote', title: '块引用' },
  { Choice: '.ql-code', title: '插入代码' },
  { Choice: '.ql-code-block', title: '插入代码段' },
  { Choice: '.ql-font', title: '字体' },
  { Choice: '.ql-size', title: '字体大小' },
  { Choice: '.ql-list[value="ordered"]', title: '编号列表' },
  { Choice: '.ql-list[value="bullet"]', title: '项目列表' },
  { Choice: '.ql-direction', title: '文本方向' },
  { Choice: '.ql-header[value="1"]', title: 'h1' },
  { Choice: '.ql-header[value="2"]', title: 'h2' },
  { Choice: '.ql-align', title: '对齐方式' },
  { Choice: '.ql-color', title: '字体颜色' },
  { Choice: '.ql-background', title: '背景颜色' },
  { Choice: '.ql-image', title: '插入图片' },
  { Choice: '.ql-video', title: '视频' },
  { Choice: '.ql-link', title: '插入链接' },
  { Choice: '.ql-formula', title: '插入公式' },
  { Choice: '.ql-clean', title: '清除字体格式' },
  { Choice: '.ql-script[value="sub"]', title: '下标' },
  { Choice: '.ql-script[value="super"]', title: '上标' },
  { Choice: '.ql-indent[value="-1"]', title: '向左缩进' },
  { Choice: '.ql-indent[value="+1"]', title: '向右缩进' },
  { Choice: '.ql-header .ql-picker-label', title: '标题大小' },
  { Choice: '.ql-header .ql-picker-item[data-value="1"]', title: '标题一' },
  { Choice: '.ql-header .ql-picker-item[data-value="2"]', title: '标题二' },
  { Choice: '.ql-header .ql-picker-item[data-value="3"]', title: '标题三' },
  { Choice: '.ql-header .ql-picker-item[data-value="4"]', title: '标题四' },
  { Choice: '.ql-header .ql-picker-item[data-value="5"]', title: '标题五' },
  { Choice: '.ql-header .ql-picker-item[data-value="6"]', title: '标题六' },
  { Choice: '.ql-header .ql-picker-item:last-child', title: '标准' },
  { Choice: '.ql-size .ql-picker-item[data-value="small"]', title: '小号' },
  { Choice: '.ql-size .ql-picker-item[data-value="large"]', title: '大号' },
  { Choice: '.ql-size .ql-picker-item[data-value="huge"]', title: '超大号' },
  { Choice: '.ql-size .ql-picker-item:nth-child(2)', title: '标准' },
  { Choice: '.ql-align .ql-picker-item:first-child', title: '居左对齐' },
  { Choice: '.ql-align .ql-picker-item[data-value="center"]', title: '居中对齐' },
  { Choice: '.ql-align .ql-picker-item[data-value="right"]', title: '居右对齐' },
  { Choice: '.ql-align .ql-picker-item[data-value="justify"]', title: '两端对齐' }
]
export default {
  name: "Editor",
  components: {
    quillEditor,
    upLoad: () => import("@/components/uploads/index")
  },
  data() {
    return {
      form: {
        zgnr: '',
        zgmc: '',
        zglb: ''
      },
      sjlbArr: ['全部'],
      ywbh: '',
      ywxh:'',
      zgxh:'',
      grInfo: JSON.parse(localStorage.getItem('_userinfo')),
      imgList: [],
      editorOption:null,
      isDis:false,
      isSubmit:true,
      btnShow:true
    };
  },
created() {
  if(this.$route.query.ywxh){
    this.isDis=true
    this.ywxh=this.$route.query.ywxh
    const vm = this;
    this.editorOption = {
      theme: 'snow',
      placeholder: '请输入正文',
      modules: {
        toolbar: {
          container: toolbarOptions,
          handlers: {
            image: function() {
              const input = document.createElement('input');
              input.type = 'file';
              input.accept = 'image/*';
              
              input.onchange = async () => {
                if (!input.files?.[0]) return;
                
                try {
                  const quill = vm.$refs.QuillEditor.quill;
                  const range = quill.getSelection();
                  if (!range) {
                    vm.$message.warning('请先选择插入位置');
                    return;
                  }
                  // 新增Base64转换部分
                  const file = input.files[0];
                  console.log(file)
                  const reader = new FileReader();
                  // 创建Promise处理异步读取
                  const base64Data = await new Promise((resolve, reject) => {
                    reader.onload = () => resolve(reader.result);
                    reader.onerror = error => reject(error);
                    reader.readAsDataURL(file);
                  });
                  let requestData={
                    data:base64Data.split(',')[1],
                    suffix:file.type.split('/')[1]
                  }
                  //这里要新写一个接口
                  const res = await vm.$http.post('/file/file/only/save', requestData);
                  
                  quill.insertEmbed(range.index, 'image', res);
                  quill.setSelection(range.index + 1);
                  
                } catch (err) {
                  vm.$message.error('上传失败');
                  console.error(err);
                }
              };
              input.click();
            },
            link: function() {
              const quill = vm.$refs.QuillEditor.quill
              const range = quill.getSelection()
              
              if (!range) {
                vm.$message.error('请先选择要添加链接的文本')
                return
              }
              
              const href = prompt('请输入链接地址')
              if (!href) return
              // 在链接处理函数中添加验证
              const isValidUrl = urlString => {
                try { 
                  return Boolean(new URL(urlString)) 
                } catch(e){ 
                  return false
                }
              }

              // 在获取href后添加
              if (!isValidUrl(href)) {
                vm.$message.error('链接地址格式不正确')
                return
              }
              if (range.length > 0) {
                // 为选中文本添加链接（自动带新窗口属性）
                quill.format('link', href)
              } else {
                // 插入带链接的文本
                const text = prompt('请输入链接文字') || href
                quill.insertText(range.index, text, { link: href })
                quill.setSelection(range.index + text.length)
              }
            }
          }
        }
      }
    };
  }else{
    if (this.$route.query.ywbh) {
      this.ywbh = this.$route.query.ywbh
      this.zgxh = this.$route.query.zgxh
      this.ywxh = this.$route.query.hdxh
      if(this.$route.query.btn){
        this.btnShow=false
      }
      this.getDetail()
    }
  }
},
  mounted() {
        // 初始化时处理已有链接
    const links = this.$el.querySelectorAll('.ql-editor a')
    links.forEach(link => {
      if (!link.getAttribute('target')) {
        link.setAttribute('target', '_blank')
      }
    })
    this.initTitle()
  },
  methods: {
    initTitle() {
      for (let item of titleConfig) {
        let tip = document.querySelector('.quill-editor ' + item.Choice)
        if (!tip) continue
        tip.setAttribute('title', item.title)
      }
    },
    //获取公告详情
    getDetail() {
      this.$http.post('/web/pubQueryDetail', {
        ywbh: this.ywbh,
        zgxh:this.zgxh
      }).then(res => {
        this.form.zglb=res.zglb
        this.form.zgmc=res.zgmc
        this.form.zgnr=res.zgnr
        //获取业务定义
        if(this.$route.query.hdxh){
          this.$http.get(`/ywdy/getYwdy?ywmcxh=${this.$route.query.hdxh}`).then(res1=>{
            if(res1.hddy.hdwzh=='首活动'){
              this.isDis=true
            }else{
              this.isSubmit=false
            }
          })
        }
      })
    },
    save(){
      if (!this.form.zgnr) {
        this.$message.error('公告内容不能为空！')
      }
      if (!this.form.zgmc) {
        this.$message.error('公告标题不能为空！')
      }
      if (!this.form.zglb) {
        this.$message.error('信息类别不能为空！')
      }
      this.$http.post('/web/pubSave', {
        ywbh: this.ywbh,
        zgnr: this.form.zgnr,
        zgmc: this.form.zgmc,
        zgxh:this.zgxh,
        zglb:this.form.zglb,
        ywdyxh: this.ywxh
      }).then(res => {
        this.$confirm('保存成功!',[{
          text:'知道了',
          onPress:()=>{
            this.$router.back()
          }
        }])
      })
    },
    submit() {
      this.$http.post("/web/pubSubmit",{
        hdxh:this.ywxh,
        ywbh:this.ywbh,
        yijian:'同意'
      }).then(res1=>{
        this.$confirm('提交成功!',[{
          text:'知道了',
          onPress:()=>{
            this.$router.push('/index')
          }
        }])
      })
    },
    back() {
      this.$http.post("/web/pubBack",{
        hdxh:this.ywxh,
        ywbh:this.ywbh,
        yijian:'不同意'
      }).then(res1=>{
        this.$confirm('提交成功',[{
          text:'知道了',
          onPress:()=>{
            this.$router.push('/index')
          }
        }])
      })
    },
    deleteFn() {
        this.$http.post('/web/pubDelete', {
          ywbh: this.ywbh
        }).then(res => {
          this.$confirm('删除成功!',[{
            text:'知道了',
            onPress:()=>{
              this.$router.back()
            }
          }])
        })
    }
  },
};
</script>
<style scoped>
/* 在全局样式中添加 */
.ql-editor a {
  color: #1890ff;
  text-decoration: underline;
}
.ql-editor a[target="_blank"]::after {
  content: "↗";
  font-size: 0.8em;
  margin-left: 2px;
  color: #999;
}
</style>

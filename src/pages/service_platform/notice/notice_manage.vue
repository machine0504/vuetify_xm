<template>
  <div>
    <up-load v-if="ywbh" v-show="false" class="ml" :ywbh="ywbh" :imgdata="imgList" wjmc="电子签名" wjxh="15"></up-load>
    <bit-input label="标题" v-model="form.ycsjmc" style="width:80%;margin:auto;"></bit-input>
    <bit-select noDefault label="信息类别" v-model="form.sjlb" :items="sjlbArr" style="width:80%;margin:auto;"></bit-select>
    <quill-editor ref="QuillEditor" v-model="form.content" :options="editorOption" style="width:80%;height:600px;margin:auto;margin-bottom:80px;margin-top:20px" />
    <v-col class="d-flex justify-space-around" cols="12">
      <v-btn color="primary" @click="submit">
        {{$route.query.ywbh? '保存':'提交'}}
      </v-btn>
      <v-btn color="primary" @click="back">
        返回
      </v-btn>
    </v-col>
  </div>
</template>
<script>
import { quillEditor } from 'vue-quill-editor'
import '@/assets/quill.snow.css'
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
        content: '',
        ycsjmc: '',
        sjlb: ''
      },
      sjlbArr: ['全部'],
      ywbh: '',
      grInfo: JSON.parse(localStorage.getItem('_userinfo')),
      imgList: [],
      editorOption: {
        theme: 'snow',
        placeholder: '请输入正文',
        modules: {
          toolbar: {
            container: toolbarOptions,
            handlers: {
              image: function (value) {
                if (value) {
                  // 调用一体化的图片上传组件
                  document.querySelector('.upload').click()
                } else {
                  this.quill.format('image', false)
                }
              }
            }
          }
        }
      }
    };
  },
  watch: {
    'imgList.length': {
      handler(newValue, oldValue) {
        if (newValue == 1) {
          // 获取富文本组件实例
          let quill = this.$refs.QuillEditor.quill
          // 如果上传成功
          console.log(this.imgList)
          if (this.imgList.length > 0) {
            // 获取光标所在位置
            let length = quill.getSelection().index;
            // 插入图片，res为服务器返回的图片链接地址
            quill.insertEmbed(length, 'image', this.imgList[0].zjlj)
            // 调整光标到最后
            quill.setSelection(length + 1)
            //清空图片数组
            this.imgList = []
          } else {
            // 提示信息，需引入Message
            this.$message.error('图片插入失败！')
          }
        }
      }
    }
  },
  mounted() {
    this.initTitle()
    if (this.$route.query.ywbh) {
      this.ywbh = this.$route.query.ywbh
      this.getDetail()
    } else {
      this.getYwbh()
    }
  },
  methods: {
    initTitle() {
      for (let item of titleConfig) {
        let tip = document.querySelector('.quill-editor ' + item.Choice)
        if (!tip) continue
        tip.setAttribute('title', item.title)
      }
    },
    getYwbh() {
      this.$http.post('/web/savegsgg', {
        ywbh: this.ywbh,
        ycsj: this.form.content,
        ycsjmc: this.form.ycsjmc,
        cjgr: this.grInfo.grxh,
        cjgrmc: this.grInfo.grqch,
        sjlb: this.form.sjlb,
        ywdyxh: 22515
      }).then(res => {
        if (res.code == 200) {
          this.ywbh = res.data.ywbh
        } else {
          this.$message.error(res.msg)
        }
      })
    },
    //获取公告详情
    getDetail() {
      this.$http.post('/web/getgsgg', {
        ywbh: this.$route.query.ywbh,
      }).then(res => {
        if (res.code == 200) {
          this.form.content = res.data.ycsjz
          this.form.ycsjmc = res.data.ycsjmc
          this.form.sjlb = res.data.ycsjlb
        } else {
          this.$message.error(res.msg)
        }
      })
    },
    submit() {
      console.log(this.form.content);
      if (!this.form.content) {
        this.$message.error('公告内容不能为空！')
      }
      if (!this.form.ycsjmc) {
        this.$message.error('公告标题不能为空！')
      }
      if (!this.form.sjlb) {
        this.$message.error('信息类别不能为空！')
      }
      this.$http.post('/web/savegsgg', {
        ywbh: this.ywbh,
        ycsj: this.form.content,
        ycsjmc: this.form.ycsjmc,
        cjgr: this.grInfo.grxh,
        cjgrmc: this.grInfo.grqch,
        sjlb: this.form.sjlb,
        ywdyxh: 22515
      }).then(res => {
        if (res.code == 200) {
          this.$message.success(res.msg)
          this.$router.back()
        } else {
          this.$message.error(res.msg)
        }
      })
    },
    back() {
      //新增返回时删除改业务
      if (!this.$route.query.ywbh) {
        this.$http.post('/web/deletegsgg', {
          ywbh: this.ywbh
        }).then(res => {
        })
      }
      this.$router.back()
    }
  },
};
</script>

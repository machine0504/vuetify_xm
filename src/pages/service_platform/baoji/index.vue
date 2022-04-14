<template>
  <el-container>
    <el-header height="300" class="head">

    </el-header>
    <el-main>Main</el-main>
    <el-footer>Footer</el-footer>
  </el-container>
</template>
<script>
import { Container, Header, Main, Footer } from 'element-ui'
import BaoJi from '../common.js'
export default {
  components: {
    'el-header': Header,
    'el-container': Container,
    'el-main': Main,
    'el-footer': Footer,
  },
  data() {
    return {

    }
  },
  methods: {
  }

}
</script>
<style lang="scss" scoped>
.head {
  width: 100%;
  height: 300px;
  background: url("./images/head-bg.png") no-repeat center;
  padding: 60px 370px 0 370px;
}
</style>

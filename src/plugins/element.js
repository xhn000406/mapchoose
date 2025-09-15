import Vue from 'vue'
import {Message,MessageBox,Loading} from 'element-ui'


//消息提示框
Vue.prototype.$message=Message;
Vue.prototype.$confirm=MessageBox.confirm;
Vue.prototype.$Loading=Loading;

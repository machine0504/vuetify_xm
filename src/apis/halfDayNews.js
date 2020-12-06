import http from '../common/http';

//获取半日报列表数据
export const getHalfDaysListApi =async () => http.get('/sloth/btbList?grxh=1');
//添加数据
export const addDateApi=async (data)=>http.post('/sloth',data);
//修改数据
export const updataBTBApi=async (data)=>http.put('/sloth/updateBTB',data);
//删除数据
export const deleteBTBApi=async (data)=>http.delete(`/sloth/deleteBTB?ywbh=${data}`,data);
//跳转到添加页面
export const toaddDatePageApi=async ()=>http.get('/sloth/toAdd');
//提交数据
export const submitDateApi=async (data) => http.post('/workflow/submit',data,{bitload:false});
//驳回数据
export const gobackApi=async (data) => http.post('/workflow/back',data,{bitload:false});
//按业务序号搜索 部门经理审核列表
export const getywxhListApi =async (data) => http.get(`/sloth/btbListByYwxh?grxh=1&ywxh=${data}`,data);
//业务定义
export const getYwdy = async (data) =>http.get( '/lywdy/getYwdy)', {params:data,bitload:false});
<!--
 * @Author: your name
 * @Date: 2021-11-20 00:11:16
 * @LastEditTime: 2021-11-20 00:14:01
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \jf-nlitc\src\views\Home\swyzt\swjc\sk\index.vue
-->
<template>
    <!-- 水库 -->
    <div class="top">
        <div class="raining">
            <p>雨水情</p>
        </div>
        <div class="tubiao">
            <div id="topcharts" style="width:450px;height:180px; margin-left: 0px"></div>
        </div>
        <div class="biao">
            <div id="biaocharts" style="width:450px;height:180px; margin-left: 0px"></div>
        </div>
    </div>
</template>

<script>
import * as echarts from 'echarts'
export default {
    data() {
        return {
            option: {
                title: {
                    text: '',
                },
                tooltip: {
                    trigger: 'axis',
                    axisPointer: {
                        type: 'shadow',
                    },
                },
                legend: {
                    itemHeight: 10,
                    itemWidth: 10,
                    icon: 'circle', // 修改形状
                    itemGap: 15, // 修改间距
                    top: 20,
                    textStyle: {
                        //图例文字的样式
                        color: 'rgba(255,255,255,0.8)',
                        fontSize: 12,
                    },
                    data: ['来水量', '溢洪道泄水流量', '取水口取水量'],
                },
                grid: {
                    left: '3%',
                    right: '4%',
                    bottom: '10%',

                    containLabel: true,
                },
                xAxis: {
                    type: 'category',
                    axisLabel: {
                        textStyle: {
                            color: 'rgba(255,255,255,0.8)',
                        },
                    },
                    axisTick: {
                        //x轴刻度线
                        show: false,
                    },
                    data: ['6点', '7点', '8点', '9点', '10点', '11点', '12点', '13点'],
                },
                yAxis: {
                    type: 'value',
                    max: 400,
                    min: 0,
                    splitNumber: 5,

                    axisLabel: {
                        textStyle: {
                            color: 'rgba(255,255,255,0.8)',
                        },
                    },

                    splitLine: {
                        show: true,
                        lineStyle: {
                            type: 'dashed',
                            color: 'rgba(255,255,255,0.1)',
                            // color:rgba(255,255,255,.5)
                        },
                    },
                },
                series: [
                    {
                        name: '来水量',
                        smooth: true,
                        type: 'line',
                        symbol: 'none', //这句就是去掉点的
                        data: [248, 258, 300, 210, 310, 200, 100, 150],
                    },
                    {
                        name: '溢洪道泄水流量',
                        type: 'line',
                        smooth: true,
                        symbol: 'none', //这句就是去掉点的
                        data: [110, 110, 150, 50, 200, 300, 40, 61],
                    },
                    {
                        name: '取水口取水量',
                        smooth: true,
                        type: 'line',
                        symbol: 'none', //这句就是去掉点的
                        data: [60, 180, 50, 210, 100, 310, 150, 250],
                    },
                ],
            },
            options: {
                title: {
                    text: '溢洪道水深',
                    left: '0%',
                    top: '0%',
                    // textAlign: 'center',
                    textStyle: {
                        color: 'rgba(255,255,255,.7)',
                        fontWeight: 'bold',
                        fontSize: 15,
                    },
                },
                tooltip: {
                    trigger: 'axis',
                    axisPointer: {
                        type: 'shadow',
                    },
                },
                legend: {
                    show: false,
                },
                grid: {
                    left: '3%',
                    right: '4%',
                    bottom: '10%',

                    containLabel: true,
                },
                xAxis: {
                    show: false,
                    type: 'category',
                    axisLabel: {
                        textStyle: {
                            color: 'rgba(255,255,255,0.8)',
                        },
                    },
                    axisTick: {
                        //x轴刻度线
                        show: false,
                    },
                    data: ['6点', '7点', '8点', '9点', '10点', '11点', '12点', '13点'],
                },
                yAxis: {
                    type: 'value',
                    max: 400,
                    min: 0,
                    splitNumber: 5,

                    axisLabel: {
                        textStyle: {
                            color: 'rgba(255,255,255,0.8)',
                        },
                    },

                    splitLine: {
                        show: true,
                        lineStyle: {
                            type: 'dashed',
                            color: 'rgba(255,255,255,0.1)',
                            // color:rgba(255,255,255,.5)
                        },
                    },
                },
                series: [
                    {
                        name: '来水量',
                        smooth: true,
                        type: 'line',
                        symbol: 'none', //这句就是去掉点的
                        areaStyle: {
                            opacity: 1,
                            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                                {
                                    offset: 0,
                                    color: 'rgba(95, 213, 236, 0.7)',
                                },
                                {
                                    offset: 1,
                                    color: 'rgba(95, 213, 236, 0)',
                                },
                            ]),
                        },
                        data: [300, 300, 300, 300, 300, 300, 300, 300],
                    },
                ],
            },
        }
    },
    computed: {},
    watch: {},
    methods: {
        showchart() {
            let myChart = echarts.init(document.getElementById('topcharts'))
            myChart.setOption(this.option)
        },
        showschart() {
            let myChart = echarts.init(document.getElementById('biaocharts'))
            myChart.setOption(this.options)
        },
    },
    created() {},
    mounted() {
        this.showchart()
        this.showschart()
    },
    beforeCreate() {},
    beforeMount() {},
    beforeUpdate() {},
    updated() {},
    beforeDestroy() {},
    destroyed() {},
    activated() {},
    components: {},
}
</script>

<style lang="scss" scoped>
.top {
    width: 100%;
    // height: 43%;
    // border: 1px solid red;
    .raining {
        width: 100%;
        height: 25px;
        // border: 1px solid red;
        background: url('../../../../../../../src/assets/images/home/top.png') no-repeat center;
        background-size: 99% 100%;
        p {
            margin-left: 15px;
            font-family: OPPOSans;
            font-size: 18px;
        }
    }
    .level {
        width: 100%;
        height: 60px;
        // border: 1px solid red;
        margin-top: 20px;
        display: flex;
        justify-content: space-between;
        .level-content {
            width: 25%;
            // height: 60px;
            // border: 1px solid red;
            // text-align: center;
            font-family: OPPOSans;

            .level-top {
                span:nth-child(1) {
                    font-size: 20px;
                    line-height: 32px;
                    color: #e8effb;
                    margin-left: 14px;
                }
                span:nth-child(2) {
                    font-size: 18px;
                    color: #e8effb;
                    opacity: 0.4;
                    margin-left: 2px;
                }
            }
            .shuiwei {
                font-size: 14.4px;
                line-height: 25px;
                letter-spacing: 0.6px;
                margin-left: 14px;
                color: #e8effb;
            }
        }
        .level-content:nth-child(1) {
            width: 20%;
        }
        .level-content:nth-child(4) {
            width: 22%;
            // text-align: right;
        }
    }
}
</style>

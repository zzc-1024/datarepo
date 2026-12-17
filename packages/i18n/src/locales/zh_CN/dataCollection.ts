export const data_collection = {
  description: '数据采集应用占位页面，具体采集流程等待协作成员实现。',
  create_task: '新建采集任务',
  tasks: '采集任务',
  task_placeholder: 'TODO: 注册采集任务列表与任务创建入口。',
  records: '采集记录',
  record_placeholder: 'TODO: 注册采集结果查询与状态展示。',
  sources: '数据源',
  source_placeholder: 'TODO: 注册数据源配置与连接测试入口。',
} as const;

export type DataCollectionMessages = typeof data_collection;

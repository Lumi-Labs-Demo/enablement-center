import { Worker } from '@notionhq/workers'
const worker = new Worker()
export default worker
worker.customBlock('enablementCourses', {
  name:'Enablement Courses', description:'Explore courses, follow learning paths, and track individual progress.', icon:{type:'emoji',emoji:'📚'}, path:'./blocks/hello-world', command:'npx vite build', output:'dist', slashCommand:'enablement-courses', version:1,
  grants:[{action:'page.read',resource:'data_sources'},{action:'page.insert',resource:'data_sources'},{action:'page.update',resource:'data_sources'},{action:'page.archive',resource:'data_source:steps'},{action:'user.read',resource:'current_user'}],
  dataSources:{
    courses:{name:'Courses',description:'Course catalog',properties:{name:{name:'Name',type:'title'},description:{name:'Description',type:'rich_text'},category:{name:'Category',type:'rich_text'}}},
    modules:{name:'Modules',description:'Training modules and lesson content',properties:{name:{name:'Name',type:'title'},course:{name:'Course',type:'relation'},description:{name:'Description',type:'rich_text'},category:{name:'Category',type:'rich_text'},lesson:{name:'Lesson',type:'rich_text'},duration:{name:'Duration (min)',type:'number'}}},
    paths:{name:'Learning paths',description:'Curated learning paths',properties:{name:{name:'Name',type:'title'},description:{name:'Description',type:'rich_text'}}},
    steps:{name:'Path steps',description:'Ordered modules in learning paths',properties:{name:{name:'Name',type:'title'},path:{name:'Path',type:'relation'},module:{name:'Module',type:'relation'},order:{name:'Order',type:'number'}}},
    progress:{name:'Learner progress',description:'Progress by learner and module',properties:{name:{name:'Name',type:'title'},learner:{name:'Learner',type:'people'},module:{name:'Module',type:'relation'},status:{name:'Status',type:'select'}}}
  }
})

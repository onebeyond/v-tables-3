import merge from 'merge';

export default function(source, page = 1) {

  let data =  {
    activeState: false,
    userColumnsDisplay: [],
    userControlsColumns: false,
    displayColumnsDropdown: false,
    selectedRows:[],
    collapsedGroups:[]
  }

  data = merge(data, {
    count:0,
    customQueries:{},
    query:null,
    page,
    limit:10,
    windowWidth:typeof window!=='undefined'?window.innerWidth:null,
    orderBy: {
      column:false,
      ascending:true
    }
  }); 

  if (source=='server') data.data = []

    return data;
}

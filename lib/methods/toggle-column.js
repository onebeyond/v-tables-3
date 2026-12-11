module.exports = function(column) {
    
    if (!this.userControlsColumns) {
        this.userColumnsDisplay = JSON.parse(JSON.stringify(this.allColumns));                
        this.userControlsColumns = true;            
    }

    if (this.userColumnsDisplay.includes(column)) {
        
        // can't have no columns
        if (this.userColumnsDisplay.length===1) return;
        
        var index = this.userColumnsDisplay.indexOf(column);
        this.userColumnsDisplay.splice(index, 1);

        // the picker's markup lives in the body, so it has to be removed along with its filter
        if (this.opts.dateColumns.includes(column) && this.refs.filters[column] && typeof $ !== 'undefined') {
            var picker = $(this.refs.filters[column]).data('daterangepicker');
            if (picker) picker.remove();
        }
    } else {
        this.userColumnsDisplay.push(column);
    }

    this.updateState('userControlsColumns', true);
    this.updateState('userColumnsDisplay', this.userColumnsDisplay);

    this.$nextTick(()=>{
        this._setFiltersDOM(this.query);

        if (this.userColumnsDisplay.includes(column) && this.opts.dateColumns.includes(column) && this.hasDateFilters()) {
            this.initDateFilters();
        }
    });

}
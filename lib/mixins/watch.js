import resizableColumns from "../helpers/resizeable-columns";

module.exports = {
    // a heading added later needs its resize handle
    columns() {
        if (this.opts.resizableColumns) {
            this.$nextTick(() => {
                resizableColumns(
                    this.refs.table,
                    this.hasChildRow,
                    this.opts.childRowTogglerFirst,
                    this.resizableColumns,
                    this.opts.stickyHeader
                )
            })
        }
    }
}

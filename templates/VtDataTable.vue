<template>

    <div :class="`VueTables VueTables--${props.source}`">

        <div :class="props.theme.row">
            <div :class="props.theme.column">
                <div v-if="!props.opts.filterByColumn && props.opts.filterable"
                     :class="`${props.theme.field} ${props.theme.inline} ${props.theme.left} VueTables__search`">
                    <slot-content :render="props.slots.beforeFilter"/>
                    <vt-generic-filter/>
                    <slot-content :render="props.slots.afterFilter"/>
                </div>
                <slot-content :render="props.slots.afterFilterWrapper"/>

                <div v-if="(props.perPageValues.length > 1 || props.opts.alwaysShowPerPageSelect) && !props.opts.pagination.virtual"
                     :class="`${props.theme.field} ${props.theme.inline} ${props.theme.right} VueTables__limit`">
                    <slot-content :render="props.slots.beforeLimit"/>
                    <vt-per-page-selector/>
                    <slot-content :render="props.slots.afterLimit"/>

                </div>

                <div class="VueTables__pagination-wrapper" v-if="props.opts.pagination.dropdown && props.totalPages > 1">
                    <div :class="`${props.theme.field} ${props.theme.inline} ${props.theme.right} VueTables__dropdown-pagination`">
                        <vt-dropdown-pagination/>
                    </div>
                </div>

                <div v-if="props.opts.columnsDropdown"
                     :class="`VueTables__columns-dropdown-wrapper ${props.theme.right} ${props.theme.dropdown.container}`">
                    <vt-columns-dropdown/>
                </div>
            </div>
        </div>

        <slot-content :render="props.slots.beforeTable"/>
        <div class="table-responsive VueTables__wrapper">
            <vt-table/>
            <observer v-if="props.opts.pagination.virtual" @intersect="props.setPage(props.page + 1)"/>
        </div>
        <slot-content :render="props.slots.afterTable"/>

        <vt-pagination v-if="!props.opts.pagination.virtual && props.opts.pagination.show"/>
        <vt-pagination-count v-if="props.opts.pagination.virtual || props.opts.pagination.dropdown"/>

    </div>
</template>

<script>
    import VtColumnsDropdown from '@onebeyond/v-tables-3/compiled/components/VtColumnsDropdown'
    import VtDropdownPagination from '@onebeyond/v-tables-3/compiled/components/VtDropdownPagination'
    import VtGenericFilter from '@onebeyond/v-tables-3/compiled/components/VtGenericFilter'
    import VtPerPageSelector from '@onebeyond/v-tables-3/compiled/components/VtPerPageSelector'
    import VtPagination from '@onebeyond/v-tables-3/compiled/components/VtPagination'
    import VtPaginationCount from '@onebeyond/v-tables-3/compiled/components/VtPaginationCount'
    import VtTable from '@onebeyond/v-tables-3/compiled/components/VtTable'
    import Observer from '@onebeyond/v-tables-3/compiled/components/Observer'

    // The slots you pass to the table (beforeFilter, afterTable...) arrive as functions: this
    // renders one, or nothing when the slot wasn't passed
    const SlotContent = ({render}) => typeof render === 'function' ? render() : render

    export default {
        name: "MyDataTable",
        props: ['props'],
        components: {
            VtGenericFilter,
            VtPerPageSelector,
            VtColumnsDropdown,
            VtDropdownPagination,
            VtTable,
            VtPagination,
            VtPaginationCount,
            Observer,
            SlotContent
        }
    }
</script>

<template>
    <tr class="VueTables__filters-row">
        <th v-if="props.opts.selectable.mode" class="VueTables__select-row"></th>
        <th v-if="props.hasChildRow && props.opts.childRowTogglerFirst && props.opts.showChildRowToggler"></th>
        <th v-for="column in props.columns" :key="column" :class="props.columnClass(column)">
            <div v-if="props.filterable(column) || props.slots[`filter__${column}`]"
                 :class="`VueTables__column-filter VueTables__${column}-filter-wrapper`">
                <component v-if="props.filterable(column)" :is="props.filterType(column)" :column="column"/>
                <slot-content :render="props.slots[`filter__${column}`]"/>
            </div>
        </th>
        <th v-if="props.hasChildRow && !props.opts.childRowTogglerFirst && props.opts.showChildRowToggler"></th>
    </tr>
</template>

<script>
    import VtDateFilter from '@onebeyond/v-tables-3/compiled/components/VtDateFilter'
    import VtListFilter from '@onebeyond/v-tables-3/compiled/components/VtListFilter'
    import VtTextFilter from '@onebeyond/v-tables-3/compiled/components/VtTextFilter'

    // The `filter__<column>` slots you pass to the table arrive as functions: this renders one,
    // or nothing when the slot wasn't passed
    const SlotContent = ({render}) => typeof render === 'function' ? render() : render

    export default {
        name: "MyFiltersRow",
        props: ['props'],
        components: {
            VtDateFilter,
            VtListFilter,
            VtTextFilter,
            SlotContent
        }
    }
</script>

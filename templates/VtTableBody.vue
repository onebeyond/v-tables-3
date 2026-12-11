<template>
    <tbody :class="props.theme.tbody">
    <slot-content :render="props.slots.prependBody"/>
    <vt-no-results-row v-if="props.data.length === 0"/>
    <rows :table="props"/>
    <slot-content :render="props.slots.appendBody"/>
    </tbody>
</template>

<script>
    import {h} from 'vue'
    import VtNoResultsRow from '@onebeyond/v-tables-3/compiled/components/VtNoResultsRow'
    import VtTableRow from '@onebeyond/v-tables-3/compiled/components/VtTableRow'
    import VtChildRow from '@onebeyond/v-tables-3/compiled/components/VtChildRow'
    import VtGroupRow from '@onebeyond/v-tables-3/compiled/components/VtGroupRow'

    // The slots you pass to the table (prependBody, appendBody) arrive as functions: this
    // renders one, or nothing when the slot wasn't passed
    const SlotContent = ({render}) => typeof render === 'function' ? render() : render

    // Builds the rows (and the group and child rows between them) from the table's props
    const Rows = ({table}) => {
        const rows = []

        const addRow = (row, index) => {
            rows.push(h(VtTableRow, {row, index: table.initialIndex + index + 1}))

            if (table.hasChildRow && table.openChildRows.includes(row[table.uniqueRowId])) {
                rows.push(h(VtChildRow, {row, index: table.initialIndex + index + 1}))
            }
        }

        // `groupBy` nests the data in groups, one level per column
        const addGroups = (groups, level = 1) => {
            groups.forEach(group => {
                rows.push(h(VtGroupRow, {level, value: group.value}))

                if (table.canToggleGroups && table.collapsedGroups.includes(group.value)) return

                if (level === table.groupBy.length) {
                    group.data.forEach(addRow)
                } else {
                    addGroups(group.data, level + 1)
                }
            })
        }

        if (table.groupBy && table.source === 'client') {
            addGroups(table.data)
        } else {
            table.data.forEach(addRow)
        }

        return rows
    }

    export default {
        name: "MyTableBody",
        props: ['props'],
        components: {
            VtNoResultsRow,
            SlotContent,
            Rows
        }
    }
</script>

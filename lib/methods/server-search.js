module.exports = function (e, dateEvent) {

    let query = this.query;

    // in case we pass an object manually (mostly used for init-date-filters should refactor
    if (Object.prototype.toString.call(e).slice(8, -1) == 'Object') {
        query = e;

        this.query = query;

        var name = dateEvent.target.name;
        var value = dateEvent.target.value;

        if (name) {
            this.dispatch('filter', {name, value});
            this.dispatch(`filter::${name}`, value);
        } else {
            this.dispatch('filter', value);
        }

        this.updateState('query', query);

    } else if (e) {
        let name = this.getName(e.target.name);
        let value = e.target.value;

        if (name) {
            query[name] = value;
        } else {
            query = value;
        }

        this.query = query

        if (name) {
            this.dispatch('filter', {name, value});
            this.dispatch(`filter::${name}`, value);
        } else {
            this.dispatch('filter', value);
        }

        this.updateState('query', query);
    }


    return search(this, query);
}

function search(that, query) {
    that.page = 1;
    that.updateState('page', 1);
    that.getData();

}

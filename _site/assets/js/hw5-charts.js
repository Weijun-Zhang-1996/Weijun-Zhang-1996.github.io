(() => {
  "use strict";

  const format = new Intl.NumberFormat("en-US");
  const countrySignal = "selected_country";

  function tableRows(table, rows, labelField) {
    const body = document.createDocumentFragment();
    for (const row of rows) {
      const entry = document.createElement("tr");
      const label = document.createElement("th");
      label.scope = "row";
      label.textContent = row[labelField];
      const count = document.createElement("td");
      count.textContent = format.format(row.Reports);
      entry.append(label, count);
      body.append(entry);
    }
    table.tBodies[0].replaceChildren(body);
  }

  function connectCountryMenu(host, spec, view, rows) {
    const select = host.querySelector("select");
    if (select) {
      select.setAttribute("aria-label", "Country");
      document.querySelector("#hw5-country-control").append(host.querySelector(".vega-bindings"));
    }

    const table = document.querySelector("#hw5-shapes-table");
    const summary = document.querySelector("#hw5-shapes-summary");
    const groups = new Map(spec.params[0].bind.options.map(country => [
      country,
      rows.filter(row => row.Country === country).sort((left, right) => left.Rank - right.Rank)
    ]));

    function update(country) {
      const selection = groups.get(country);
      const total = selection.reduce((sum, row) => sum + row.Reports, 0);
      tableRows(table, selection, "Shape");
      table.caption.textContent = "Reported shape counts for " + country;
      summary.textContent = country + ": " + format.format(total) + " reports, " +
        selection.length + " recorded shape labels.";
    }

    update(view.signal(countrySignal));
    view.addSignalListener(countrySignal, (_, country) => update(country));
  }

  async function render(host) {
    const originalStatus = host.querySelector(".hw5-load-status");
    try {
      const response = await fetch(host.getAttribute("schema-url"));
      if (!response.ok) throw new Error("Chart data returned HTTP " + response.status);
      const spec = await response.json();
      const rows = spec.data.values ?? spec.datasets[spec.data.name];
      const result = await window.vegaEmbed(host, spec, { actions: false, renderer: "svg" });
      await result.view.runAsync();
      originalStatus.remove();
      if (host.id === "hw5-annual") {
        tableRows(document.querySelector("#hw5-annual-table"), rows, "Year");
      } else {
        connectCountryMenu(host, spec, result.view, rows);
      }

      // MAIDR 5 reads the rendered SVG and refreshes its data when the Vega view updates.
      try {
        window.maidrVegaLite?.bindVegaLite(result.view, spec, { id: host.id + "-maidr" });
      } catch (error) {
        console.error("MAIDR could not attach to " + host.id, error);
      }
    } catch (error) {
      originalStatus.textContent = "The chart could not load. Reload the page to try again.";
      host.replaceChildren(originalStatus);
      console.error("Unable to display " + host.id, error);
    }
  }

  document.querySelectorAll("vegachart.hw5-chart").forEach(render);
})();

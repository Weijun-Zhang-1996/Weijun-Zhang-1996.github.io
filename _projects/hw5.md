---
name: UFO Sighting Reports
tools: [Python, Pandas, Altair, Vega-Lite, MAIDR]
description: Annual reporting patterns and a country-by-country comparison of reported UFO shapes.
permalink: /projects/hw5/
custom_js:
  - hw5-charts
---

<link rel="stylesheet" href="{{ '/assets/css/hw5.css' | relative_url }}">

# UFO Sighting Reports

The IS445 UFO dataset contains 80,332 sighting reports. Each record has a sighting timestamp, a submission date, and fields for the reported location and shape. These charts explore when people filed reports and how their descriptions vary across countries.

## Annual trends in UFO sighting reports

The blue line shows the number of reports filed each year. The horizontal axis uses a temporal encoding so equal distances represent equal periods. Vertical position on a shared quantitative scale makes counts comparable, and the line connects successive years. A single dark blue makes the one series easy to follow against the light background. The tooltip gives the year and exact count. In Python, I checked for exact duplicates, parsed the submission date as month/day/year, excluded invalid or missing submission dates, and counted rows by submission year. The archive starts in March 1998 and ends in May 2014, so I left both partial years out and retained the 15 intervening years. The series peaks at 8,090 reports in 2012, then falls to 7,562 in 2013. These totals reflect records in the archive and can be affected by reporting delays, public attention, and archive coverage. They cannot establish the frequency of UFO activity.

<vegachart id="hw5-annual" class="hw5-chart" schema-url="{{ '/assets/json/ufo-annual-reports.json' | relative_url }}">
  <p class="hw5-load-status" role="status">Loading the annual chart.</p>
</vegachart>
<details>
  <summary>View the annual counts as a table</summary>
  <table id="hw5-annual-table">
    <caption>Reports by submission year, 1999 to 2013</caption>
    <thead><tr><th scope="col">Year</th><th scope="col">Reports</th></tr></thead>
    <tbody></tbody>
  </table>
</details>

## Distribution of reported UFO shapes by country

The bars compare the counts of shape labels recorded for the selected country or pooled countries. Shape is nominal, and placing the labels on the vertical axis leaves room to read longer names. Bar length uses a quantitative axis, with the most frequent shapes at the top and ties ordered alphabetically. A single dark teal keeps bar length as the visual cue, and the tooltip gives the country, shape, and exact count. In Python, I normalized case and whitespace, mapped five country codes to country names, and combined “Changed” with “Changing.” I kept the recorded labels “Unknown” and “Other,” excluded missing countries and shapes, and counted reports in each country–shape group over the full dataset window. Only recorded categories appear. The pooled view includes 69,001 reports with both fields. It gives more weight to countries with more reports, so within-country ranks help when comparing descriptions across countries.

### Filter by country

Use the **Country** menu to choose a country. **All Countries** starts with the pooled counts for all five countries with usable labels. The chart reorders the bars and rescales the horizontal axis to suit the selected subset. This makes smaller subsets easier to read. Switch countries to compare which labels rank highest, and use the tooltip or table to compare exact counts across views.

<div id="hw5-country-control"></div>
<vegachart id="hw5-shapes" class="hw5-chart" schema-url="{{ '/assets/json/ufo-shapes-by-country.json' | relative_url }}">
  <p class="hw5-load-status" role="status">Loading the shape chart.</p>
</vegachart>
<p id="hw5-shapes-summary" role="status"></p>
<details>
  <summary>View the selected shape counts as a table</summary>
  <table id="hw5-shapes-table">
    <caption>Reported shape counts</caption>
    <thead><tr><th scope="col">Reported shape</th><th scope="col">Reports</th></tr></thead>
    <tbody></tbody>
  </table>
</details>

## Explore with MAIDR

Press **Tab** to focus a chart, then use **Left** and **Right** to move through the annual line, or **Up** and **Down** to move through the horizontal bars. **T** toggles text, **S** toggles sonification, and **B** toggles braille. Use **Ctrl+/** for keyboard help. Press **Tab** or **Shift+Tab** to leave the chart. With NVDA, switch to focus mode with **NVDA+Space** if browse mode intercepts chart keys. The data tables also support standard screen reader table navigation. [MAIDR keyboard controls](https://maidr.ai/docs/CONTROLS.html).

## Data and analysis

{% include elements/button.html link="https://github.com/UIUC-iSchool-DataViz/is445_data/raw/main/ufo-scrubbed-geocoded-time-standardized-00.csv" text="The Data" %}
{% include elements/button.html link="https://github.com/Weijun-Zhang-1996/Weijun-Zhang-1996.github.io/blob/main/python_notebooks/Workbook.ipynb" text="The Analysis" %}

<script src="https://cdn.jsdelivr.net/npm/vega@5.33.1/build/vega.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/vega-lite@5.23.0/build/vega-lite.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/vega-embed@6.29.0/build/vega-embed.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/maidr@5.0.0/dist/maidr.js"></script>
<script src="https://cdn.jsdelivr.net/npm/maidr@5.0.0/dist/vegalite.js"></script>

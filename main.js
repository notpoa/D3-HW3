const w = 900;
const h = 500;
const margin = 50;

const svg = d3.select("svg");

d3.csv("coffee.csv").then(data => {

    data.forEach(d => {
        d.hot = +d.hot;
        d.cold = +d.cold;
    });

    const xScale = d3.scaleBand()
        .domain(data.map(d => d.month))
        .range([margin, w - margin])
        .padding(0.2);

    const yScale = d3.scaleLinear()
        .domain([0, 110])
        .range([h - margin, margin]);

    const bottomAxis = d3.axisBottom()
        .scale(xScale);

    svg.append("g")
        .attr("class", "axis")
        .attr("transform", "translate(0," + (h - margin) + ")")
        .call(bottomAxis);

    const leftAxis = d3.axisLeft()
        .scale(yScale);

    svg.append("g")
        .attr("class", "axis")
        .attr("transform", "translate(" + margin + ",0)")
        .call(leftAxis);

    const bars = svg.selectAll("rect")
        .data(data)
        .enter()
        .append("rect")
        .attr("class", "bar")
        .attr("x", d => xScale(d.month))
        .attr("y", d => yScale(d.hot))
        .attr("width", xScale.bandwidth())
        .attr("height", d => h - margin - yScale(d.hot));

    d3.select("#hotBtn")
        .on("click", function () {

            bars.data(data)
                .transition()
                .duration(1000)
                .attr("y", d => yScale(d.hot))
                .attr("height", d => h - margin - yScale(d.hot))
                .attr("fill", "#8b5e3c");

        });

    d3.select("#coldBtn")
        .on("click", function () {

            bars.data(data)
                .transition()
                .duration(1000)
                .attr("y", d => yScale(d.cold))
                .attr("height", d => h - margin - yScale(d.cold))
                .attr("fill", "#3f88c5");

        });

});
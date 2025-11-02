// Simple Chart Library for Hospital Management System
class SimpleChart {
    constructor(containerId, data, options = {}) {
        this.container = document.getElementById(containerId);
        this.data = data;
        this.options = {
            type: options.type || 'bar',
            title: options.title || '',
            colors: options.colors || ['#3498db', '#2ecc71', '#e74c3c', '#f39c12', '#9b59b6'],
            height: options.height || 300,
            animate: options.animate !== undefined ? options.animate : true,
            ...options
        };
        this.init();
    }

    init() {
        this.container.innerHTML = '';
        this.container.style.height = `${this.options.height}px`;
        this.container.style.position = 'relative';
        
        if (this.options.title) {
            const title = document.createElement('h3');
            title.textContent = this.options.title;
            title.style.textAlign = 'center';
            title.style.marginBottom = '15px';
            this.container.appendChild(title);
        }

        if (this.options.type === 'bar') {
            this.renderBarChart();
        } else if (this.options.type === 'pie') {
            this.renderPieChart();
        } else if (this.options.type === 'line') {
            this.renderLineChart();
        }
    }

    renderBarChart() {
        const chartContainer = document.createElement('div');
        chartContainer.style.display = 'flex';
        chartContainer.style.alignItems = 'flex-end';
        chartContainer.style.justifyContent = 'space-around';
        chartContainer.style.height = '80%';
        chartContainer.style.padding = '0 10px';
        
        const maxValue = Math.max(...this.data.map(item => item.value));
        
        this.data.forEach((item, index) => {
            const barContainer = document.createElement('div');
            barContainer.style.display = 'flex';
            barContainer.style.flexDirection = 'column';
            barContainer.style.alignItems = 'center';
            barContainer.style.width = `${100 / this.data.length}%`;
            
            const bar = document.createElement('div');
            const height = (item.value / maxValue) * 100;
            bar.style.width = '60%';
            bar.style.backgroundColor = this.options.colors[index % this.options.colors.length];
            bar.style.borderRadius = '4px 4px 0 0';
            bar.style.transition = 'height 1s ease-in-out';
            bar.style.height = this.options.animate ? '0%' : `${height}%`;
            
            const label = document.createElement('div');
            label.textContent = item.label;
            label.style.fontSize = '12px';
            label.style.marginTop = '5px';
            label.style.textAlign = 'center';
            
            const value = document.createElement('div');
            value.textContent = item.value;
            value.style.fontSize = '14px';
            value.style.fontWeight = 'bold';
            value.style.marginTop = '5px';
            
            barContainer.appendChild(bar);
            barContainer.appendChild(label);
            barContainer.appendChild(value);
            chartContainer.appendChild(barContainer);
            
            if (this.options.animate) {
                setTimeout(() => {
                    bar.style.height = `${height}%`;
                }, 100 * index);
            }
        });
        
        this.container.appendChild(chartContainer);
    }

    renderPieChart() {
        const chartContainer = document.createElement('div');
        chartContainer.style.position = 'relative';
        chartContainer.style.width = '100%';
        chartContainer.style.height = '80%';
        chartContainer.style.display = 'flex';
        chartContainer.style.justifyContent = 'center';
        
        const canvas = document.createElement('canvas');
        canvas.width = 200;
        canvas.height = 200;
        chartContainer.appendChild(canvas);
        
        const ctx = canvas.getContext('2d');
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const radius = Math.min(centerX, centerY) * 0.8;
        
        const total = this.data.reduce((sum, item) => sum + item.value, 0);
        let startAngle = 0;
        
        // Create legend
        const legend = document.createElement('div');
        legend.style.marginLeft = '20px';
        legend.style.display = 'flex';
        legend.style.flexDirection = 'column';
        legend.style.justifyContent = 'center';
        
        this.data.forEach((item, index) => {
            const slice = (item.value / total) * (2 * Math.PI);
            const endAngle = startAngle + slice;
            
            ctx.beginPath();
            ctx.moveTo(centerX, centerY);
            ctx.arc(centerX, centerY, radius, startAngle, endAngle);
            ctx.fillStyle = this.options.colors[index % this.options.colors.length];
            ctx.fill();
            
            // Add legend item
            const legendItem = document.createElement('div');
            legendItem.style.display = 'flex';
            legendItem.style.alignItems = 'center';
            legendItem.style.marginBottom = '5px';
            
            const colorBox = document.createElement('div');
            colorBox.style.width = '15px';
            colorBox.style.height = '15px';
            colorBox.style.backgroundColor = this.options.colors[index % this.options.colors.length];
            colorBox.style.marginRight = '5px';
            
            const labelText = document.createElement('span');
            labelText.textContent = `${item.label}: ${item.value} (${Math.round((item.value / total) * 100)}%)`;
            
            legendItem.appendChild(colorBox);
            legendItem.appendChild(labelText);
            legend.appendChild(legendItem);
            
            startAngle = endAngle;
        });
        
        chartContainer.appendChild(legend);
        this.container.appendChild(chartContainer);
    }

    renderLineChart() {
        const chartContainer = document.createElement('div');
        chartContainer.style.height = '80%';
        chartContainer.style.position = 'relative';
        chartContainer.style.padding = '0 10px';
        
        const canvas = document.createElement('canvas');
        canvas.width = this.container.clientWidth - 20;
        canvas.height = this.container.clientHeight * 0.8;
        chartContainer.appendChild(canvas);
        
        const ctx = canvas.getContext('2d');
        const maxValue = Math.max(...this.data.map(item => item.value));
        const padding = 40;
        const chartWidth = canvas.width - padding * 2;
        const chartHeight = canvas.height - padding * 2;
        
        // Draw axes
        ctx.beginPath();
        ctx.moveTo(padding, padding);
        ctx.lineTo(padding, canvas.height - padding);
        ctx.lineTo(canvas.width - padding, canvas.height - padding);
        ctx.strokeStyle = '#ccc';
        ctx.stroke();
        
        // Plot points
        const points = this.data.map((item, index) => {
            const x = padding + (index / (this.data.length - 1)) * chartWidth;
            const y = canvas.height - padding - (item.value / maxValue) * chartHeight;
            return { x, y, label: item.label, value: item.value };
        });
        
        // Draw line
        ctx.beginPath();
        ctx.moveTo(points[0].x, points[0].y);
        for (let i = 1; i < points.length; i++) {
            ctx.lineTo(points[i].x, points[i].y);
        }
        ctx.strokeStyle = this.options.colors[0];
        ctx.lineWidth = 3;
        ctx.stroke();
        
        // Draw points
        points.forEach((point, index) => {
            ctx.beginPath();
            ctx.arc(point.x, point.y, 6, 0, 2 * Math.PI);
            ctx.fillStyle = this.options.colors[index % this.options.colors.length];
            ctx.fill();
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 2;
            ctx.stroke();
            
            // Draw labels
            ctx.fillStyle = '#333';
            ctx.font = '12px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(point.label, point.x, canvas.height - padding + 20);
            
            // Draw values
            ctx.fillStyle = '#333';
            ctx.font = '12px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(point.value, point.x, point.y - 15);
        });
        
        this.container.appendChild(chartContainer);
    }
}
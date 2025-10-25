import ChartPlaceholder from './ChartPlaceholder';

export default function ChartsSection() {
  return (
    <div className="space-y-6">
      <ChartPlaceholder
        title="Aftershock Decay"
        subtitle="Omori's Law: n(t) = K / (c + t)^p"
      />
      <div className="bg-[#111927] rounded-2xl border border-cyan-500/20 p-6">
        <p className="text-sm text-gray-400 leading-relaxed">
          <strong className="text-cyan-400">Omori's Law</strong> describes the rate of aftershock decay after a main earthquake. 
          The formula shows that aftershock frequency decreases over time, with the decay rate following a power-law relationship. 
          This empirical law helps seismologists predict how many aftershocks to expect in the hours, days, and weeks following a major seismic event.
        </p>
      </div>

      <ChartPlaceholder
        title="Magnitude Distribution"
        subtitle="Gutenberg-Richter Law: log₁₀ N = a - bM"
      />
      <div className="bg-[#111927] rounded-2xl border border-cyan-500/20 p-6">
        <p className="text-sm text-gray-400 leading-relaxed">
          <strong className="text-cyan-400">Gutenberg-Richter Law</strong> relates earthquake magnitude to frequency on a logarithmic scale. 
          For each unit increase in magnitude, the number of earthquakes decreases by approximately 10 times. This relationship helps 
          scientists understand the distribution of earthquake sizes in a region and predict the likelihood of future large events.
        </p>
      </div>

      <ChartPlaceholder
        title="Energy Comparison"
        subtitle="Comparing Historical Events"
      />
      <div className="bg-[#111927] rounded-2xl border border-cyan-500/20 p-6">
        <p className="text-sm text-gray-400 leading-relaxed">
          Seismic energy release increases exponentially with magnitude. A magnitude 9.0 earthquake releases over 1,000 times more energy 
          than a magnitude 7.0 event. This visualization compares the energy released by major historical earthquakes, showing the dramatic 
          difference in destructive potential between moderate and great earthquakes.
        </p>
      </div>
    </div>
  );
}

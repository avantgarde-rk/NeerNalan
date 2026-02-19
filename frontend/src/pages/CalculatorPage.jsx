import { useState } from 'react';
import { Droplet, Leaf, DollarSign, Calculator, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CalculatorPage = () => {
    const [householdSize, setHouseholdSize] = useState(4);
    const [results, setResults] = useState(null);

    const calculate = () => {
        const totalWater = householdSize * 135;
        const greywaterDaily = totalWater * 0.6;
        const greywaterMonthly = greywaterDaily * 30;

        const nitrogen = (greywaterMonthly / 1000) * 0.3;
        const phosphorus = (greywaterMonthly / 1000) * 0.1;
        const potassium = (greywaterMonthly / 1000) * 0.2;

        const waterSavings = greywaterMonthly * 0.05;
        const fertilizerSavings = (nitrogen + phosphorus + potassium) * 200;

        const totalSavings = waterSavings + fertilizerSavings;

        setResults({
            greywaterMonthly: greywaterMonthly.toFixed(0),
            nitrogen: nitrogen.toFixed(2),
            phosphorus: phosphorus.toFixed(2),
            potassium: potassium.toFixed(2),
            totalSavings: totalSavings.toFixed(0)
        });
    };

    return (
        <div className="bg-gradient-to-br from-green-50 to-blue-50 min-h-screen py-10 px-4">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                    <div className="inline-block p-4 bg-white rounded-full shadow-lg mb-6">
                        <Leaf className="w-10 h-10 text-green-500" />
                    </div>
                    <h1 className="text-5xl font-extrabold text-gray-800 mb-4 tracking-tight">Waste-to-Resource <span className="text-green-600">Calculator</span></h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">Discover the hidden value in your wastewater. Save money and support a circular economy.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">

                    {/* Input Section */}
                    <div className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100">
                        <h2 className="text-2xl font-bold text-gray-800 mb-8 flex items-center">
                            <Calculator className="mr-3 text-blue-500" /> Calculate Impact
                        </h2>

                        <div className="mb-10">
                            <label className="block text-gray-500 text-sm font-bold uppercase tracking-wider mb-4">Household Size (People)</label>
                            <div className="flex flex-col items-center">
                                <span className="text-6xl font-black text-deepBlue mb-6">{householdSize}</span>
                                <input
                                    type="range"
                                    min="1"
                                    max="20"
                                    value={householdSize}
                                    onChange={(e) => setHouseholdSize(parseInt(e.target.value))}
                                    className="w-full h-4 bg-gray-200 rounded-full appearance-none cursor-pointer accent-aqua hover:accent-deepBlue transition-all"
                                />
                                <div className="flex justify-between w-full mt-2 text-gray-400 text-xs font-bold">
                                    <span>1 Person</span>
                                    <span>20 People</span>
                                </div>
                            </div>
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={calculate}
                            className="w-full bg-deepBlue hover:bg-black text-white font-bold py-5 rounded-2xl shadow-lg hover:shadow-2xl transition flex items-center justify-center text-lg group"
                        >
                            Generate Report <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1" />
                        </motion.button>
                    </div>

                    {/* Results Section */}
                    <div className="space-y-6">
                        <AnimatePresence mode="wait">
                            {results ? (
                                <motion.div
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    className="space-y-6"
                                >
                                    <div className="bg-white p-8 rounded-3xl shadow-lg border-l-8 border-blue-500 flex items-center justify-between">
                                        <div>
                                            <p className="text-gray-400 text-xs font-bold uppercase mb-1">Reusable Greywater</p>
                                            <h3 className="text-4xl font-extrabold text-gray-800">{results.greywaterMonthly} <span className="text-lg text-gray-400 font-medium">L/mo</span></h3>
                                        </div>
                                        <div className="bg-blue-50 p-4 rounded-full">
                                            <Droplet className="w-8 h-8 text-blue-500" />
                                        </div>
                                    </div>

                                    <div className="bg-white p-8 rounded-3xl shadow-lg border-l-8 border-green-500 flex items-center justify-between">
                                        <div>
                                            <p className="text-gray-400 text-xs font-bold uppercase mb-1">Recovered Nutrients (NPK)</p>
                                            <h3 className="text-4xl font-extrabold text-gray-800">{(parseFloat(results.nitrogen) + parseFloat(results.phosphorus) + parseFloat(results.potassium)).toFixed(2)} <span className="text-lg text-gray-400 font-medium">kg/mo</span></h3>
                                        </div>
                                        <div className="bg-green-50 p-4 rounded-full">
                                            <Leaf className="w-8 h-8 text-green-500" />
                                        </div>
                                    </div>

                                    <div className="bg-gradient-to-r from-deepBlue to-blue-900 p-8 rounded-3xl shadow-2xl text-white transform scale-105 border-4 border-white">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <p className="text-blue-200 text-xs font-bold uppercase mb-2">Estimated Annual Savings</p>
                                                <h3 className="text-5xl font-extrabold">₹ {results.totalSavings}</h3>
                                                <p className="text-sm mt-4 text-blue-200 bg-white/10 inline-block px-3 py-1 rounded-full">Based on local utility rates</p>
                                            </div>
                                            <DollarSign className="w-12 h-12 text-yellow-400" />
                                        </div>
                                    </div>
                                </motion.div>
                            ) : (
                                <div className="h-full flex items-center justify-center text-gray-400 text-center p-10 border-2 border-dashed border-gray-200 rounded-3xl">
                                    <p>Select household size and click Calculate to see your eco-impact.</p>
                                </div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CalculatorPage;

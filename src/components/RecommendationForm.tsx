'use client';
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './RecommendationForm.module.css';

export default function RecommendationForm() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        minBudget: 500000,
        maxBudget: 3000000,
        types: [] as string[],
        fuels: [] as string[],
        usages: [] as string[]
    });

    const toggleSelection = (category: 'types' | 'fuels' | 'usages', value: string) => {
        setFormData(prev => ({
            ...prev,
            [category]: prev[category].includes(value)
                ? prev[category].filter(item => item !== value)
                : [...prev[category], value]
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const queryParams = new URLSearchParams({
            minBudget: formData.minBudget.toString(),
            maxBudget: formData.maxBudget.toString(),
            types: formData.types.join(','),
            fuels: formData.fuels.join(','),
            usages: formData.usages.join(',')
        });
        router.push(`/results?${queryParams.toString()}`);
    };

    return (
        <section id="recommendation-form" className={styles.section}>
            <div className="container">
                <h2 className="section-title">İdeal Arabanı Bul</h2>
                <form onSubmit={handleSubmit} className={styles.form}>

                    <div className={styles.group}>
                        <label className={styles.label}>Bütçe Aralığı (TL)</label>
                        <div className={styles.rangeContainer}>
                            <div className={styles.rangeInputs}>
                                <div className={styles.rangeInput}>
                                    <label>Min</label>
                                    <input
                                        type="range"
                                        min="500000"
                                        max="5000000"
                                        step="50000"
                                        value={formData.minBudget}
                                        onChange={(e) => {
                                            const val = Number(e.target.value);
                                            if (val <= formData.maxBudget) {
                                                setFormData({ ...formData, minBudget: val });
                                            }
                                        }}
                                        className={styles.range}
                                    />
                                    <div className={styles.value}>{formData.minBudget.toLocaleString('tr-TR')} TL</div>
                                </div>
                                <div className={styles.rangeInput}>
                                    <label>Max</label>
                                    <input
                                        type="range"
                                        min="500000"
                                        max="5000000"
                                        step="50000"
                                        value={formData.maxBudget}
                                        onChange={(e) => {
                                            const val = Number(e.target.value);
                                            if (val >= formData.minBudget) {
                                                setFormData({ ...formData, maxBudget: val });
                                            }
                                        }}
                                        className={styles.range}
                                    />
                                    <div className={styles.value}>{formData.maxBudget.toLocaleString('tr-TR')} TL</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className={styles.group}>
                        <label className={styles.label}>Araç Tipi <span className={styles.hint}>(Birden fazla seçebilirsiniz)</span></label>
                        <div className={styles.options}>
                            {['Sedan', 'SUV', 'Hatchback'].map(type => (
                                <button
                                    key={type}
                                    type="button"
                                    className={`${styles.option} ${formData.types.includes(type) ? styles.active : ''}`}
                                    onClick={() => toggleSelection('types', type)}
                                >
                                    {type}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className={styles.group}>
                        <label className={styles.label}>Yakıt Tipi <span className={styles.hint}>(Birden fazla seçebilirsiniz)</span></label>
                        <div className={styles.options}>
                            {['Gas', 'Diesel', 'Hybrid', 'EV'].map(fuel => (
                                <button
                                    key={fuel}
                                    type="button"
                                    className={`${styles.option} ${formData.fuels.includes(fuel) ? styles.active : ''}`}
                                    onClick={() => toggleSelection('fuels', fuel)}
                                >
                                    {fuel === 'Gas' ? 'Benzin' : fuel === 'EV' ? 'Elektrik' : fuel}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className={styles.group}>
                        <label className={styles.label}>Kullanım Amacı <span className={styles.hint}>(Birden fazla seçebilirsiniz)</span></label>
                        <div className={styles.options}>
                            {['City', 'Long distance', 'Family'].map(usage => (
                                <button
                                    key={usage}
                                    type="button"
                                    className={`${styles.option} ${formData.usages.includes(usage) ? styles.active : ''}`}
                                    onClick={() => toggleSelection('usages', usage)}
                                >
                                    {usage === 'City' ? 'Şehir İçi' : usage === 'Long distance' ? 'Uzun Yol' : 'Aile'}
                                </button>
                            ))}
                        </div>
                    </div>

                    <button type="submit" className={`${styles.submit} btn-primary`}>
                        Önerileri Gör
                    </button>
                </form>
            </div>
        </section>
    );
}

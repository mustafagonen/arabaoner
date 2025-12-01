'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import CarCard from '@/components/CarCard';
import carsData from '@/data/cars.json';
import styles from './results.module.css';

function ResultsContent() {
    const searchParams = useSearchParams();
    const minBudget = Number(searchParams.get('minBudget')) || 0;
    const maxBudget = Number(searchParams.get('maxBudget')) || 10000000;
    const types = searchParams.get('types')?.split(',').filter(Boolean) || [];
    const fuels = searchParams.get('fuels')?.split(',').filter(Boolean) || [];
    const usages = searchParams.get('usages')?.split(',').filter(Boolean) || [];

    // Progressive recommendation engine with fallback logic
    const getRecommendations = () => {
        // Try 1: All filters with 10% budget flexibility
        let results = carsData.filter(car => {
            const withinBudget = car.price >= minBudget && car.price <= maxBudget * 1.1;
            const matchesType = types.length === 0 || types.includes(car.type);
            const matchesFuel = fuels.length === 0 || fuels.includes(car.fuel);
            const matchesUsage = usages.length === 0 || usages.includes(car.usage);
            return withinBudget && matchesType && matchesFuel && matchesUsage;
        });

        if (results.length > 0) {
            return { cars: results, level: 'exact' };
        }

        // Try 2: Relax budget to 30%
        results = carsData.filter(car => {
            const withinBudget = car.price >= minBudget * 0.7 && car.price <= maxBudget * 1.3;
            const matchesType = types.length === 0 || types.includes(car.type);
            const matchesFuel = fuels.length === 0 || fuels.includes(car.fuel);
            const matchesUsage = usages.length === 0 || usages.includes(car.usage);
            return withinBudget && matchesType && matchesFuel && matchesUsage;
        });

        if (results.length > 0) {
            return { cars: results, level: 'relaxed_budget' };
        }

        // Try 3: Budget only (ignore other filters)
        results = carsData.filter(car => {
            return car.price >= minBudget * 0.7 && car.price <= maxBudget * 1.3;
        });

        if (results.length > 0) {
            return { cars: results, level: 'budget_only' };
        }

        // Try 4: Show all cars sorted by price
        return { cars: [...carsData], level: 'all' };
    };

    const { cars: filteredCars, level } = getRecommendations();

    // Sort by proximity to budget midpoint
    const recommendations = filteredCars
        .sort((a, b) => {
            const midBudget = (minBudget + maxBudget) / 2;
            const scoreA = Math.abs(a.price - midBudget);
            const scoreB = Math.abs(b.price - midBudget);
            return scoreA - scoreB;
        })
        .slice(0, 10);

    const formatList = (items: string[], translator: (item: string) => string) => {
        if (items.length === 0) return 'Hepsi';
        return items.map(translator).join(', ');
    };

    const translateUsage = (usage: string) => {
        if (usage === 'City') return 'Şehir İçi';
        if (usage === 'Long distance') return 'Uzun Yol';
        if (usage === 'Family') return 'Aile';
        return usage;
    };

    const translateFuel = (fuel: string) => {
        if (fuel === 'Gas') return 'Benzin';
        if (fuel === 'EV') return 'Elektrik';
        return fuel;
    };

    const getResultMessage = () => {
        if (level === 'exact') {
            return `İhtiyaçlarınıza tam uygun ${recommendations.length} araç bulduk:`;
        } else if (level === 'relaxed_budget') {
            return `Kriterlerinize yakın ${recommendations.length} araç bulduk (bütçe aralığı genişletildi):`;
        } else if (level === 'budget_only') {
            return `Bütçenize uygun ${recommendations.length} araç öneriyoruz:`;
        } else {
            return `Size önerebileceğimiz ${recommendations.length} araç:`;
        }
    };

    return (
        <main className={styles.main}>
            <div className="container">
                <h1 className="section-title">Size Özel Öneriler</h1>
                <div className={styles.filters}>
                    <span>Bütçe: {minBudget.toLocaleString('tr-TR')} - {maxBudget.toLocaleString('tr-TR')} TL</span>
                    {types.length > 0 && <span>Tip: {formatList(types, t => t)}</span>}
                    {fuels.length > 0 && <span>Yakıt: {formatList(fuels, translateFuel)}</span>}
                    {usages.length > 0 && <span>Kullanım: {formatList(usages, translateUsage)}</span>}
                </div>

                <p className={styles.subtitle}>
                    {getResultMessage()}
                </p>
                <div className={styles.grid}>
                    {recommendations.map(car => (
                        <CarCard key={car.id} car={car} />
                    ))}
                </div>
            </div>
        </main>
    );
}

export default function ResultsPage() {
    return (
        <Suspense fallback={<div className={styles.loading}>Yükleniyor...</div>}>
            <ResultsContent />
        </Suspense>
    );
}

import Image from 'next/image';
import styles from './CarCard.module.css';

interface CarProps {
    car: {
        id: number;
        brand: string;
        model: string;
        price: number;
        type: string;
        fuel: string;
        usage: string;
        image: string;
        description: string;
    };
}

export default function CarCard({ car }: CarProps) {
    return (
        <div className={styles.card}>
            <div className={styles.imageContainer}>
                {/* Using a placeholder if image fails or for mock */}
                <div className={styles.placeholderImage}>{car.brand} {car.model}</div>
                {/* <Image src={car.image} alt={`${car.brand} ${car.model}`} fill className={styles.image} /> */}
            </div>
            <div className={styles.content}>
                <div className={styles.header}>
                    <h3 className={styles.title}>{car.brand} {car.model}</h3>
                    <span className={styles.price}>{car.price.toLocaleString('tr-TR')} TL</span>
                </div>
                <p className={styles.description}>{car.description}</p>
                <div className={styles.specs}>
                    <span className={styles.spec}>{car.type}</span>
                    <span className={styles.spec}>{car.fuel}</span>
                    <span className={styles.spec}>{car.usage === 'City' ? 'Şehir İçi' : car.usage === 'Long distance' ? 'Uzun Yol' : 'Aile'}</span>
                </div>
                <button className={styles.button}>Detaylı İncele</button>
            </div>
        </div>
    );
}

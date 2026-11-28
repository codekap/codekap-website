export interface StatisticItem {
  value: string;
  number: number;
  label: string;
}

export interface Statistics {
  businessesServed: StatisticItem;
  potentialReaders: StatisticItem;
  firstCoverage: StatisticItem;
  digitalPresence: StatisticItem;
  projectsDelivered: StatisticItem;
  customerReviews: StatisticItem;
}

export const statistics: Statistics = {
  businessesServed: {
    value: "50+",
    number: 50,
    label: "Businesses Served"
  },
  potentialReaders: {
    value: "100K+",
    number: 100000,
    label: "Potential Readers"
  },
  firstCoverage: {
    value: "2025",
    number: 2025,
    label: "First National Media Coverage"
  },
  digitalPresence: {
    value: "Growing",
    number: 0,
    label: "Digital Presence"
  },
  projectsDelivered: {
    value: "65+",
    number: 65,
    label: "Projects Delivered"
  },
  customerReviews: {
    value: "50+",
    number: 50,
    label: "Google Reviews Syncing"
  }
};

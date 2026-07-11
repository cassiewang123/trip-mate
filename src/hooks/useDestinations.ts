// 获取目的地与同行人群选项

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import type { DestinationOption, Companion } from '@shared/types';

export function useDestinations() {
  const [destinations, setDestinations] = useState<DestinationOption[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    api
      .destinations()
      .then((data) => {
        if (active) {
          setDestinations(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return { destinations, loading };
}

export function useCompanions() {
  const [companions, setCompanions] = useState<Companion[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    api
      .companions()
      .then((data) => {
        if (active) {
          setCompanions(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return { companions, loading };
}

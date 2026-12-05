import { useCallback, useEffect, useState } from 'react';
import { api } from '../services/api';
import { StudioDataContext } from './useStudioData';
import {
  DEFAULT_BLOGS,
  DEFAULT_PRICING,
  DEFAULT_PROGRAMS,
  DEFAULT_REVIEWS,
  DEFAULT_TRAINING_PLANS,
} from '../data/studioDefaults';

async function fetchAllStudioCollections() {
  const [progRes, priceRes, planRes, revRes, blogRes] = await Promise.all([
    api.getPrograms(),
    api.getPricing(),
    api.getTrainingPlans(),
    api.getReviews(),
    api.getBlogs(),
  ]);
  return { progRes, priceRes, planRes, revRes, blogRes };
}

export function StudioDataProvider({ children }) {
  const [programs, setPrograms] = useState(DEFAULT_PROGRAMS);
  const [pricing, setPricing] = useState(DEFAULT_PRICING);
  const [trainingPlans, setTrainingPlans] = useState(DEFAULT_TRAINING_PLANS);
  const [reviews, setReviews] = useState(DEFAULT_REVIEWS);
  const [blogs, setBlogs] = useState(DEFAULT_BLOGS);
  const [apiConnected, setApiConnected] = useState(false);
  const [loading, setLoading] = useState(true);

  const applyStudioData = useCallback(({ progRes, priceRes, planRes, revRes, blogRes }) => {
    if (Array.isArray(progRes?.data)) setPrograms(progRes.data);
    if (Array.isArray(priceRes?.data)) setPricing(priceRes.data);
    if (Array.isArray(planRes?.data)) setTrainingPlans(planRes.data);
    if (Array.isArray(revRes?.data)) setReviews(revRes.data);
    if (Array.isArray(blogRes?.data)) setBlogs(blogRes.data);
    setApiConnected(true);
    setLoading(false);
  }, []);

  const refreshStudioData = useCallback(async () => {
    try {
      const payload = await fetchAllStudioCollections();
      applyStudioData(payload);
    } catch {
      setApiConnected(false);
      setLoading(false);
    }
  }, [applyStudioData]);

  useEffect(() => {
    let active = true;
    fetchAllStudioCollections()
      .then((payload) => {
        if (active) applyStudioData(payload);
      })
      .catch(() => {
        if (active) {
          setApiConnected(false);
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, [applyStudioData]);

  return (
    <StudioDataContext.Provider
      value={{
        programs,
        pricing,
        trainingPlans,
        reviews,
        blogs,
        apiConnected,
        loading,
        refreshStudioData,
        setReviews,
      }}
    >
      {children}
    </StudioDataContext.Provider>
  );
}

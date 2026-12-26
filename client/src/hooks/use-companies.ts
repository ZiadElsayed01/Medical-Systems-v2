"use client";

import { apiFetch, apiFetchPaginated } from "@/lib/api/client";
import type { Company } from "@/types";
import { useEffect, useState } from "react";

export function useCompanies() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    const fetchCompanies = async () => {
      try {
        setLoading(true);
        setError(null);
        const result = await apiFetchPaginated<Company>(
          "/companies?limit=100",
          {
            cache: "no-store",
            signal: controller.signal,
          },
        );
        if (!controller.signal.aborted) {
          setCompanies(result.data);
        }
      } catch (err) {
        if (controller.signal.aborted) return;
        setError(
          err instanceof Error ? err.message : "Failed to fetch companies",
        );
        console.error("Fetch companies error:", err);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    void fetchCompanies();
    return () => controller.abort();
  }, [reloadKey]);

  const refetch = () => {
    setReloadKey((k) => k + 1);
  };

  const addCompany = (newCompany: Company) => {
    setCompanies((prev) => [...prev, newCompany]);
  };

  const updateCompany = (updatedCompany: Company) => {
    setCompanies((prev) =>
      prev.map((company) =>
        company.id === updatedCompany.id ? updatedCompany : company,
      ),
    );
  };

  const deleteCompany = (companyId: string) => {
    setCompanies((prev) => prev.filter((company) => company.id !== companyId));
  };

  return {
    companies,
    loading,
    error,
    refetch,
    addCompany,
    updateCompany,
    deleteCompany,
  };
}

export function useCompany(id: string) {
  const [company, setCompany] = useState<Company | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!id) return;
    const controller = new AbortController();

    const fetchCompany = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await apiFetch<Company>(`/companies/${id}`, {
          cache: "no-store",
          signal: controller.signal,
        });
        if (!controller.signal.aborted) {
          setCompany(data);
        }
      } catch (err) {
        if (controller.signal.aborted) return;
        setError(
          err instanceof Error ? err.message : "Failed to fetch company",
        );
        console.error("Fetch company error:", err);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    void fetchCompany();
    return () => controller.abort();
  }, [id, reloadKey]);

  const refetch = () => {
    if (id) setReloadKey((k) => k + 1);
  };

  return {
    company,
    loading,
    error,
    refetch,
  };
}

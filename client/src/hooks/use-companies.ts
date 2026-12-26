"use client";

import { useState, useEffect, useCallback } from "react";
import { Company } from "@/types";

export function useCompanies() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCompanies = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_API}/companies`,
        {
          cache: "no-store",
          headers: {
            "Cache-Control": "no-cache, no-store, must-revalidate",
            Pragma: "no-cache",
            Expires: "0",
          },
        },
      );

      if (!response.ok) {
        throw new Error(`Failed to fetch companies: ${response.status}`);
      }

      const data = await response.json();
      setCompanies(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to fetch companies",
      );
      console.error("Fetch companies error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCompanies();
  }, []);

  const refetch = () => {
    fetchCompanies();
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

  const deleteCompany = (companyId: number) => {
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

  const fetchCompany = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_API}/companies/${id}`,
        {
          cache: "no-store",
          headers: {
            "Cache-Control": "no-cache, no-store, must-revalidate",
            Pragma: "no-cache",
            Expires: "0",
          },
        },
      );

      if (!response.ok) {
        if (response.status === 404) {
          setCompany(null);
          return;
        }
        throw new Error(`Failed to fetch company: ${response.status}`);
      }

      const data = await response.json();
      setCompany(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch company");
      console.error("Fetch company error:", err);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    if (id) {
      fetchCompany();
    }
  }, [id, fetchCompany]);

  const refetch = () => {
    if (id) {
      fetchCompany();
    }
  };

  return {
    company,
    loading,
    error,
    refetch,
  };
}

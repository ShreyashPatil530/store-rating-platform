import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { useAuthStore } from '../store/authStore';
import { toast } from 'sonner';
import { Star, Users, MessageSquare, TrendingUp } from 'lucide-react';

interface StoreWithRatings {
  id: string;
  name: string;
  ratings: {
    id: string;
    rating: number;
    user: {
      name: string;
      email: string;
    };
    createdAt: string;
  }[];
}

export const OwnerDashboard: React.FC = () => {
  const [store, setStore] = useState<StoreWithRatings | null>(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuthStore();

  useEffect(() => {
    const fetchStoreData = async () => {
      try {
        // In a real app, you might have an endpoint /stores/my-store
        // Here we'll search by ownerId or just get the first one if we assume 1 owner -> 1 store for demo
        const response = await api.get('/stores');
        // Filter for simplicity since backend doesn't have owner-specific GET yet
        const myStore = response.data.find((s: any) => s.ownerId === user?.id);
        
        if (myStore) {
          const detailResponse = await api.get(`/stores/${myStore.id}`);
          setStore(detailResponse.data);
        }
      } catch (error) {
        toast.error('Failed to fetch store data');
      } finally {
        setLoading(false);
      }
    };
    fetchStoreData();
  }, [user]);

  if (loading) return <div>Loading...</div>;

  if (!store) return (
    <div className="text-center py-20">
      <h2 className="text-xl font-bold">No Store Found</h2>
      <p className="text-slate-500">Contact admin to assign a store to you.</p>
    </div>
  );

  const avgRating = store.ratings.length > 0
    ? store.ratings.reduce((acc, curr) => acc + curr.rating, 0) / store.ratings.length
    : 0;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Store Analytics</h1>
        <p className="text-slate-500 mt-1">Manage your store: <span className="font-semibold text-slate-900 dark:text-white">{store.name}</span></p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-4">
            <div className="bg-yellow-500 p-3 rounded-xl text-white">
              <Star className="w-6 h-6 fill-white" />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">Average Rating</p>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{avgRating.toFixed(1)} / 5.0</h3>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-4">
            <div className="bg-blue-500 p-3 rounded-xl text-white">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">Total Raters</p>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{store.ratings.length}</h3>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-4">
            <div className="bg-green-500 p-3 rounded-xl text-white">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">Monthly Growth</p>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">+12.5%</h3>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Recent Ratings</h3>
          <button className="text-primary text-sm font-medium hover:underline flex items-center gap-1">
            <MessageSquare className="w-4 h-4" />
            View All Feedback
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50">
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">User</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Rating</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {store.ratings.map((rating) => (
                <tr key={rating.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">{rating.user.name}</p>
                      <p className="text-sm text-slate-500">{rating.user.email}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-1">
                      {[1,2,3,4,5].map(s => (
                        <Star key={s} className={`w-4 h-4 ${s <= rating.rating ? 'text-yellow-500 fill-yellow-500' : 'text-slate-200 dark:text-slate-700'}`} />
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">
                    {new Date(rating.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {store.ratings.length === 0 && (
            <div className="p-12 text-center text-slate-500">
              No ratings received yet.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

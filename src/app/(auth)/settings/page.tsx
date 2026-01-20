"use client";

import { useAuth } from '@/context/auth-context';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function SettingsPage() {
    const { user } = useAuth();
    if (!user) return null;

    return (
        <div className="animate-in max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-8">Settings</h2>
            
            <Card className="mb-8">
                <div className="p-6 border-b border-border">
                    <h3 className="text-lg font-semibold text-white">Profile</h3>
                    <p className="text-sm text-slate-400">This is how others will see you on the site.</p>
                </div>
                <div className="p-6 space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="name">Name</Label>
                        <Input id="name" defaultValue={user.name} />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" defaultValue={user.email} />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="company">Company</Label>
                        <Input id="company" defaultValue={user.company} />
                    </div>
                </div>
                <div className="p-6 bg-slate-900/50 border-t border-border flex justify-end">
                    <Button>Save Changes</Button>
                </div>
            </Card>

            <Card>
                <div className="p-6 border-b border-border">
                    <h3 className="text-lg font-semibold text-white">Plan & Billing</h3>
                    <p className="text-sm text-slate-400">You are currently on the <span className="text-primary font-medium capitalize">{user.plan}</span> plan.</p>
                </div>
                <div className="p-6">
                    <Button variant="premium">Manage Subscription</Button>
                </div>
            </Card>
        </div>
    );
}

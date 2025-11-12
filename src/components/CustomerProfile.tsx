import { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Customer } from '../types';
import { getCustomerById } from '../lib/storage';

interface CustomerProfileProps {
  customerId?: string;
  employeeName: string;
  employeeNameEn: string;
  onBack: () => void;
  onSave: (customer: Partial<Customer>) => void;
  onNext: (customerId: string) => void;
}

const SLEEP_PROBLEMS = [
  'ปวดหลัง',
  'ปวดคอ',
  'ปวดไหล่',
  'นอนกรน',
  'นอนไม่หลับ',
  'ภูมิแพ้',
  'ร้อน',
];

export function CustomerProfile({
  customerId,
  employeeName,
  employeeNameEn,
  onBack,
  onSave,
  onNext,
}: CustomerProfileProps) {
  const [formData, setFormData] = useState<Partial<Customer>>({
    name: '',
    age: 0,
    weight: 0,
    height: 0,
    gender: 'male',
    sleepPosition: 'back',
    sleepProblems: [],
    sleepWith: 'alone',
    preference: 'medium',
    roomTemperature: 25,
    budget: 0,
  });

  useEffect(() => {
    if (customerId) {
      const customer = getCustomerById(customerId);
      if (customer) {
        setFormData(customer);
      }
    }
  }, [customerId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const savedCustomerId = onSave(formData);
    if (savedCustomerId) {
      onNext(savedCustomerId);
    }
  };

  const toggleProblem = (problem: string) => {
    const currentProblems = formData.sleepProblems || [];
    if (currentProblems.includes(problem)) {
      setFormData({
        ...formData,
        sleepProblems: currentProblems.filter(p => p !== problem),
      });
    } else {
      setFormData({
        ...formData,
        sleepProblems: [...currentProblems, problem],
      });
    }
  };

  return (
    <div className="min-h-screen bg-secondary">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-6 shadow-md">
        <div className="max-w-4xl mx-auto">
          <Button
            onClick={onBack}
            variant="ghost"
            className="text-primary-foreground hover:bg-primary-foreground/10 mb-4"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            กลับ
          </Button>
          <h1>Sleep Profile Card: ข้อมูลลูกค้า</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-4 md:p-6">
        <Card className="p-6 md:p-8 shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Information */}
            <div className="space-y-4">
              <h3 className="pb-2 border-b">ข้อมูลพื้นฐาน</h3>
              
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <Label htmlFor="name">ชื่อ-นามสกุล</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="age">อายุ (ปี)</Label>
                  <Input
                    id="age"
                    type="number"
                    value={formData.age || ''}
                    onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) })}
                    required
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <Label htmlFor="weight">น้ำหนัก (กก.)</Label>
                  <Input
                    id="weight"
                    type="number"
                    value={formData.weight || ''}
                    onChange={(e) => setFormData({ ...formData, weight: parseFloat(e.target.value) })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="height">ส่วนสูง (ซม.)</Label>
                  <Input
                    id="height"
                    type="number"
                    value={formData.height || ''}
                    onChange={(e) => setFormData({ ...formData, height: parseFloat(e.target.value) })}
                    required
                  />
                </div>
              </div>

              <div>
                <Label>เพศ</Label>
                <div className="flex gap-3 mt-2">
                  {[
                    { value: 'male', label: 'ชาย' },
                    { value: 'female', label: 'หญิง' },
                    { value: 'other', label: 'อื่นๆ' },
                  ].map((option) => (
                    <Button
                      key={option.value}
                      type="button"
                      variant={formData.gender === option.value ? 'default' : 'outline'}
                      onClick={() => setFormData({ ...formData, gender: option.value as any })}
                      className="flex-1"
                    >
                      {option.label}
                    </Button>
                  ))}
                </div>
              </div>
            </div>

            {/* Sleep Information */}
            <div className="space-y-4">
              <h3 className="pb-2 border-b">ลักษณะการนอน</h3>

              <div>
                <Label>ท่าการนอนหลัก</Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-2">
                  {[
                    { value: 'back', label: 'หงาย', emoji: '😴' },
                    { value: 'right', label: 'ตะแคงขวา', emoji: '🛌' },
                    { value: 'left', label: 'ตะแคงซ้าย', emoji: '🛏️' },
                    { value: 'stomach', label: 'คว่ำ', emoji: '😪' },
                  ].map((option) => (
                    <Button
                      key={option.value}
                      type="button"
                      variant={formData.sleepPosition === option.value ? 'default' : 'outline'}
                      onClick={() => setFormData({ ...formData, sleepPosition: option.value as any })}
                      className="h-auto py-4 flex-col"
                    >
                      <span className="mb-1">{option.emoji}</span>
                      <span>{option.label}</span>
                    </Button>
                  ))}
                </div>
              </div>

              <div>
                <Label>ปัญหาขณะนอน (เลือกได้หลายข้อ)</Label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {SLEEP_PROBLEMS.map((problem) => (
                    <Badge
                      key={problem}
                      variant={(formData.sleepProblems || []).includes(problem) ? 'default' : 'outline'}
                      className="cursor-pointer px-4 py-2"
                      onClick={() => toggleProblem(problem)}
                    >
                      {problem}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <Label>การนอน</Label>
                <div className="flex gap-3 mt-2">
                  {[
                    { value: 'alone', label: 'คนเดียว' },
                    { value: 'partner', label: 'นอนคู่' },
                  ].map((option) => (
                    <Button
                      key={option.value}
                      type="button"
                      variant={formData.sleepWith === option.value ? 'default' : 'outline'}
                      onClick={() => setFormData({ ...formData, sleepWith: option.value as any })}
                      className="flex-1"
                    >
                      {option.label}
                    </Button>
                  ))}
                </div>
              </div>

              <div>
                <Label>ความชอบที่นอน</Label>
                <div className="flex gap-3 mt-2">
                  {[
                    { value: 'soft', label: 'นุ่ม' },
                    { value: 'medium', label: 'กลางๆ' },
                    { value: 'firm', label: 'แน่น' },
                  ].map((option) => (
                    <Button
                      key={option.value}
                      type="button"
                      variant={formData.preference === option.value ? 'default' : 'outline'}
                      onClick={() => setFormData({ ...formData, preference: option.value as any })}
                      className="flex-1"
                    >
                      {option.label}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <Label htmlFor="temperature">อุณหภูมิห้องโดยเฉลี่ย (°C)</Label>
                  <Input
                    id="temperature"
                    type="number"
                    value={formData.roomTemperature || ''}
                    onChange={(e) => setFormData({ ...formData, roomTemperature: parseFloat(e.target.value) })}
                  />
                </div>
                <div>
                  <Label htmlFor="budget">งบประมาณ (บาท)</Label>
                  <Input
                    id="budget"
                    type="number"
                    value={formData.budget || ''}
                    onChange={(e) => setFormData({ ...formData, budget: parseFloat(e.target.value) })}
                  />
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="pt-6 border-t space-y-4">
              <p className="text-muted-foreground text-center">
                ที่ปรึกษาของคุณ: {employeeName} ({employeeNameEn})
              </p>
              <Button
                type="submit"
                className="w-full bg-[#4CAF50] hover:bg-[#45a049] text-white py-6"
                size="lg"
              >
                {customerId ? 'บันทึกการแก้ไข และ ดูการทดลองที่นอน' : 'เริ่ม/ดู การทดลองที่นอน'}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}

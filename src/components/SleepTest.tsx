import { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, Plus, Trash2 } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card } from './ui/card';
import { Textarea } from './ui/textarea';
import { Slider } from './ui/slider';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from './ui/dialog';
import { TestResult, Customer } from '../types';
import { getTestsByCustomer, addTest, deleteTest, getCustomerById } from '../lib/storage';

interface SleepTestProps {
  customerId: string;
  employeeName: string;
  employeeNameEn: string;
  onBack: () => void;
  onNext: () => void;
}

export function SleepTest({
  customerId,
  employeeName,
  employeeNameEn,
  onBack,
  onNext,
}: SleepTestProps) {
  const [tests, setTests] = useState<TestResult[]>([]);
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [newTest, setNewTest] = useState({
    productName: '',
    softness: 3,
    support: 3,
    cooling: 3,
    satisfaction: 3,
    customerFeedback: '',
  });

  useEffect(() => {
    setTests(getTestsByCustomer(customerId));
    setCustomer(getCustomerById(customerId));
  }, [customerId]);

  const handleAddTest = () => {
    const test: TestResult = {
      id: `test-${Date.now()}`,
      customerId,
      ...newTest,
      createdAt: new Date().toISOString(),
    };
    
    addTest(test);
    setTests([...tests, test]);
    setShowAddDialog(false);
    setNewTest({
      productName: '',
      softness: 3,
      support: 3,
      cooling: 3,
      satisfaction: 3,
      customerFeedback: '',
    });
  };

  const handleDeleteTest = (testId: string) => {
    deleteTest(testId);
    setTests(tests.filter(t => t.id !== testId));
  };

  const getStarRating = (value: number) => {
    return '⭐'.repeat(value);
  };

  return (
    <div className="min-h-screen bg-secondary">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-6 shadow-md">
        <div className="max-w-6xl mx-auto">
          <Button
            onClick={onBack}
            variant="ghost"
            className="text-primary-foreground hover:bg-primary-foreground/10 mb-4"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            กลับ
          </Button>
          <h1 className="mb-2">ตารางเปรียบเทียบการทดลองที่นอน</h1>
          {customer && (
            <p className="opacity-90">
              ลูกค้า: {customer.name} | ปัญหา: {customer.sleepProblems.join(', ')}
            </p>
          )}
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-4 md:p-6 space-y-6">
        {/* Add Test Button */}
        <Button
          onClick={() => setShowAddDialog(true)}
          className="w-full md:w-auto bg-accent hover:bg-accent/90 text-accent-foreground py-6"
          size="lg"
        >
          <Plus className="mr-2 h-5 w-5" />
          เพิ่มรุ่นที่ทดลอง
        </Button>

        {/* Tests Grid */}
        {tests.length === 0 ? (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground">ยังไม่มีการทดลองที่นอน</p>
            <p className="text-muted-foreground mt-2">กดปุ่มด้านบนเพื่อเริ่มบันทึก</p>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {tests.map((test) => (
              <Card key={test.id} className="p-6 relative hover:shadow-lg transition-shadow">
                <Button
                  variant="ghost"
                  size="sm"
                  className="absolute top-2 right-2 text-destructive hover:text-destructive hover:bg-destructive/10"
                  onClick={() => handleDeleteTest(test.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>

                <h3 className="mb-4 pr-8">{test.productName}</h3>

                <div className="space-y-3">
                  <div>
                    <p className="text-muted-foreground mb-1">ความนุ่ม-แน่น</p>
                    <p>{getStarRating(test.softness)}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-1">การรองรับ</p>
                    <p>{getStarRating(test.support)}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-1">ความเย็น</p>
                    <p>{getStarRating(test.cooling)}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-1">ความพึงพอใจรวม</p>
                    <p>{getStarRating(test.satisfaction)}</p>
                  </div>
                  {test.customerFeedback && (
                    <div className="pt-2 border-t">
                      <p className="text-muted-foreground mb-1">ความเห็นลูกค้า</p>
                      <p className="italic">"{test.customerFeedback}"</p>
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="pt-6 space-y-4">
          <p className="text-muted-foreground text-center">
            ที่ปรึกษาของคุณ: {employeeName} ({employeeNameEn})
          </p>
          <Button
            onClick={onNext}
            disabled={tests.length === 0}
            className="w-full bg-accent hover:bg-accent/90 text-accent-foreground py-6"
            size="lg"
          >
            สรุปผลการแนะนำ
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Add Test Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>เพิ่มรุ่นที่ทดลอง</DialogTitle>
          </DialogHeader>

          <div className="space-y-6 py-4">
            <div>
              <Label htmlFor="productName">ชื่อรุ่นที่นอน</Label>
              <Input
                id="productName"
                value={newTest.productName}
                onChange={(e) => setNewTest({ ...newTest, productName: e.target.value })}
                placeholder="เช่น Premium Latex 10"
              />
            </div>

            <div>
              <Label>ความนุ่ม-แน่น: {getStarRating(newTest.softness)}</Label>
              <Slider
                value={[newTest.softness]}
                onValueChange={([value]) => setNewTest({ ...newTest, softness: value })}
                min={1}
                max={5}
                step={1}
                className="mt-2"
              />
            </div>

            <div>
              <Label>การรองรับ: {getStarRating(newTest.support)}</Label>
              <Slider
                value={[newTest.support]}
                onValueChange={([value]) => setNewTest({ ...newTest, support: value })}
                min={1}
                max={5}
                step={1}
                className="mt-2"
              />
            </div>

            <div>
              <Label>ความเย็น: {getStarRating(newTest.cooling)}</Label>
              <Slider
                value={[newTest.cooling]}
                onValueChange={([value]) => setNewTest({ ...newTest, cooling: value })}
                min={1}
                max={5}
                step={1}
                className="mt-2"
              />
            </div>

            <div>
              <Label>ความพึงพอใจรวม: {getStarRating(newTest.satisfaction)}</Label>
              <Slider
                value={[newTest.satisfaction]}
                onValueChange={([value]) => setNewTest({ ...newTest, satisfaction: value })}
                min={1}
                max={5}
                step={1}
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="feedback">ความเห็นลูกค้า</Label>
              <Textarea
                id="feedback"
                value={newTest.customerFeedback}
                onChange={(e) => setNewTest({ ...newTest, customerFeedback: e.target.value })}
                placeholder="บันทึกความเห็นและข้อสังเกตจากลูกค้า..."
                rows={4}
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddDialog(false)}>
              ยกเลิก
            </Button>
            <Button
              onClick={handleAddTest}
              disabled={!newTest.productName}
              className="bg-[#4CAF50] hover:bg-[#45a049] text-white"
            >
              บันทึก
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

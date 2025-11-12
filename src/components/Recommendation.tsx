import { useState, useEffect } from "react";
import {
  ArrowLeft,
  Printer,
  Mail,
  CheckCircle,
} from "lucide-react";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Card } from "./ui/card";
import { Textarea } from "./ui/textarea";
import { Input } from "./ui/input";
import {
  Customer,
  TestResult,
  Recommendation,
  Employee,
} from "../types";
import {
  getCustomerById,
  getTestsByCustomer,
  saveRecommendation,
  getRecommendationByCustomer,
} from "../lib/storage";
import { toast } from "sonner@2.0.3";

interface RecommendationProps {
  customerId: string;
  employee: Employee;
  onBack: () => void;
  onComplete: () => void;
}

export function RecommendationComponent({
  customerId,
  employee,
  onBack,
  onComplete,
}: RecommendationProps) {
  const [customer, setCustomer] = useState<Customer | null>(
    null,
  );
  const [tests, setTests] = useState<TestResult[]>([]);
  const [recommendation, setRecommendation] = useState<
    Partial<Recommendation>
  >({
    recommendedProduct: "",
    reason: "",
    pillowRecommendation: "",
    additionalNotes: "",
  });

  useEffect(() => {
    const customerData = getCustomerById(customerId);
    const testsData = getTestsByCustomer(customerId);
    const existingRec = getRecommendationByCustomer(customerId);

    setCustomer(customerData);
    setTests(testsData);

    if (existingRec) {
      setRecommendation(existingRec);
    } else if (testsData.length > 0) {
      // Auto-suggest best product
      const bestTest = testsData.reduce((best, current) =>
        current.satisfaction > best.satisfaction
          ? current
          : best,
      );
      setRecommendation({
        recommendedProduct: bestTest.productName,
        reason: `รุ่นนี้ได้คะแนนความพึงพอใจสูงสุด (${bestTest.satisfaction}/5) และเหมาะสมกับการนอนของคุณ`,
        pillowRecommendation: "",
        additionalNotes: "",
      });
    }
  }, [customerId]);

  const handleSave = () => {
    const rec: Recommendation = {
      customerId,
      recommendedProduct:
        recommendation.recommendedProduct || "",
      reason: recommendation.reason || "",
      pillowRecommendation:
        recommendation.pillowRecommendation || "",
      additionalNotes: recommendation.additionalNotes || "",
      createdAt: new Date().toISOString(),
    };

    saveRecommendation(rec);
    toast.success("บันทึกคำแนะนำเรียบร้อย");
  };

  const handlePrint = () => {
    handleSave();
    window.print();
    toast.success("กำลังเตรียมการพิมพ์...");
  };

  const handleEmail = () => {
    handleSave();
    toast.success("ส่งอีเมลเรียบร้อย (Demo Mode)");
  };

  const handleComplete = () => {
    handleSave();
    onComplete();
  };

  if (!customer) {
    return <div className="p-6">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-secondary print:bg-white">
      {/* Header - Hidden in print */}
      <div className="bg-primary text-primary-foreground p-6 shadow-md print:hidden">
        <div className="max-w-4xl mx-auto">
          <Button
            onClick={onBack}
            variant="ghost"
            className="text-primary-foreground hover:bg-primary-foreground/10 mb-4"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            กลับ
          </Button>
          <h1>บทสรุปคำแนะนำจาก Sleep Expert</h1>
        </div>
      </div>

      {/* Print Header - Visible only in print */}
      <div className="hidden print:block text-center mb-6 pt-4">
        <h1 className="mb-2">บทสรุปคำแนะนำจาก Sleep Expert</h1>
        <p className="text-muted-foreground">Mattress City</p>
      </div>

      <div className="max-w-4xl mx-auto p-4 md:p-6 print:p-0 space-y-6">
        {/* Summary Card */}
        <Card className="p-6 md:p-8 print:p-6 shadow-lg print:shadow-none print:border-0">
          <div className="space-y-6">
            {/* Header Section */}
            <div className="text-center pb-6 border-b print:break-inside-avoid">
              <h2 className="mb-2">Sleep Profile Summary</h2>
              <h3>{customer.name}</h3>
              <p className="text-muted-foreground mt-1">
                วันที่:{" "}
                {new Date().toLocaleDateString("th-TH", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>

            {/* Customer Info Summary */}
            <div className="grid md:grid-cols-2 gap-4 text-sm print:break-inside-avoid">
              <div>
                <p className="text-muted-foreground">อายุ</p>
                <p>{customer.age} ปี</p>
              </div>
              <div>
                <p className="text-muted-foreground">ท่านอน</p>
                <p>
                  {customer.sleepPosition === "back"
                    ? "หงาย"
                    : customer.sleepPosition === "left"
                      ? "ตะแคงซ้าย"
                      : customer.sleepPosition === "right"
                        ? "ตะแคงขวา"
                        : "คว่ำ"}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground">ปัญหา</p>
                <p>
                  {customer.sleepProblems.join(", ") || "-"}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground">ความชอบ</p>
                <p>
                  {customer.preference === "soft"
                    ? "นุ่ม"
                    : customer.preference === "medium"
                      ? "กลางๆ"
                      : "แน่น"}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground">น้ำหนัก</p>
                <p>{customer.weight} กก.</p>
              </div>
              <div>
                <p className="text-muted-foreground">ส่วนสูง</p>
                <p>{customer.height} ซม.</p>
              </div>
            </div>

            {/* Recommendation Section */}
            <div className="pt-6 border-t space-y-4 print:break-inside-avoid">
              <div>
                <Label
                  htmlFor="recommendedProduct"
                  className="print:hidden"
                >
                  ที่นอนที่แนะนำ
                </Label>
                <h4 className="hidden print:block mb-2">
                  ที่นอนที่แนะนำ
                </h4>
                <Input
                  id="recommendedProduct"
                  value={recommendation.recommendedProduct}
                  onChange={(e) =>
                    setRecommendation({
                      ...recommendation,
                      recommendedProduct: e.target.value,
                    })
                  }
                  placeholder="ชื่อรุ่นที่นอนที่แนะนำ"
                  className="mt-2 print:hidden"
                />
                <p className="hidden print:block p-3 bg-secondary rounded">
                  {recommendation.recommendedProduct || "-"}
                </p>
              </div>

              <div>
                <Label
                  htmlFor="reason"
                  className="print:hidden"
                >
                  เหตุผล
                </Label>
                <h4 className="hidden print:block mb-2">
                  เหตุผล
                </h4>
                <Textarea
                  id="reason"
                  value={recommendation.reason}
                  onChange={(e) =>
                    setRecommendation({
                      ...recommendation,
                      reason: e.target.value,
                    })
                  }
                  placeholder="อธิบายเหตุผลที่แนะนำรุ่นนี้..."
                  rows={4}
                  className="mt-2 print:hidden"
                />
                <p className="hidden print:block p-3 bg-secondary rounded whitespace-pre-wrap">
                  {recommendation.reason || "-"}
                </p>
              </div>

              <div>
                <Label
                  htmlFor="pillow"
                  className="print:hidden"
                >
                  หมอนที่แนะนำ
                </Label>
                <h4 className="hidden print:block mb-2">
                  หมอนที่แนะนำ
                </h4>
                <Input
                  id="pillow"
                  value={recommendation.pillowRecommendation}
                  onChange={(e) =>
                    setRecommendation({
                      ...recommendation,
                      pillowRecommendation: e.target.value,
                    })
                  }
                  placeholder="ชื่อหมอนที่แนะนำ"
                  className="mt-2 print:hidden"
                />
                <p className="hidden print:block p-3 bg-secondary rounded">
                  {recommendation.pillowRecommendation || "-"}
                </p>
              </div>

              <div>
                <Label htmlFor="notes" className="print:hidden">
                  คำแนะนำเสริม
                </Label>
                <h4 className="hidden print:block mb-2">
                  คำแนะนำเสริม
                </h4>
                <Textarea
                  id="notes"
                  value={recommendation.additionalNotes}
                  onChange={(e) =>
                    setRecommendation({
                      ...recommendation,
                      additionalNotes: e.target.value,
                    })
                  }
                  placeholder="คำแนะนำเพิ่มเติม เช่น การดูแลที่นอน, ท่านอนที่เหมาะสม..."
                  rows={4}
                  className="mt-2 print:hidden"
                />
                <p className="hidden print:block p-3 bg-secondary rounded whitespace-pre-wrap">
                  {recommendation.additionalNotes || "-"}
                </p>
              </div>
            </div>

            {/* Tests Summary */}
            {tests.length > 0 && (
              <div className="pt-6 border-t print:break-inside-avoid">
                <h4 className="mb-4">
                  รุ่นที่ทดลอง ({tests.length} รุ่น)
                </h4>
                <div className="space-y-2">
                  {tests.map((test, index) => (
                    <div
                      key={test.id}
                      className="flex justify-between items-center p-3 bg-secondary rounded-lg print:break-inside-avoid"
                    >
                      <div className="flex-1">
                        <span>
                          {index + 1}. {test.productName}
                        </span>
                      </div>
                      <span className="text-muted-foreground whitespace-nowrap ml-4">
                        ⭐ {test.satisfaction}/5
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Employee Business Card */}
            <div className="pt-6 border-t print:break-before">
              <h4 className="mb-4">ติดต่อที่ปรึกษา</h4>
              <Card className="p-6 bg-primary text-primary-foreground print:break-inside-avoid">
                <div className="space-y-2">
                  <h3>
                    {employee.name} ({employee.nameEn})
                  </h3>
                  <p className="opacity-90">
                    {employee.position} | {employee.branch}
                  </p>
                  <div className="pt-4 space-y-1">
                    <p>📞 โทร: {employee.phone}</p>
                    <p>💬 Line: {employee.lineId}</p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Footer for print */}
            <div className="hidden print:block text-center text-muted-foreground pt-6 border-t mt-6">
              <p>ขอบคุณที่ไว้วางใจ Mattress City</p>
              <p className="mt-1">
                เอกสารนี้สร้างโดยระบบ Sleep Expert
              </p>
            </div>
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="space-y-3 print:hidden">
          <div className="grid md:grid-cols-2 gap-3">
            <Button
              onClick={handlePrint}
              variant="outline"
              size="lg"
              className="py-6"
            >
              <Printer className="mr-2 h-5 w-5" />
              พิมพ์สรุป
            </Button>
            <Button
              onClick={handleEmail}
              variant="outline"
              size="lg"
              className="py-6"
            >
              <Mail className="mr-2 h-5 w-5" />
              ส่งเข้าอีเมล/Line
            </Button>
          </div>
          <Button
            onClick={handleComplete}
            className="w-full bg-[#4CAF50] hover:bg-[#45a049] text-white py-6"
            size="lg"
          >
            <CheckCircle className="mr-2 h-5 w-5" />
            เสร็จสิ้น (กลับหน้าแรก)
          </Button>
        </div>
      </div>
    </div>
  );
}
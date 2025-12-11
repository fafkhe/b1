import { Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Product } from './entities/product.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ProductService {

  constructor(
    @InjectRepository(Product) private readonly productRepo: Repository<Product>
  ) { }

  async create(createProductDto: CreateProductDto) {

    let all: Partial<Product>[] = [
      {
        name: "شورت زنانه پد دار",
        description: "شورت زنانه با پد بهداشتی یکبار مصرف",
        pictures: ["https://asenasize.ir/wp-content/uploads/2025/05/%D8%AC%D9%88%D8%B1%D8%A7-%D9%88-%D8%B4%D9%88%D8%B1%D8%AA-21.jpg"],
        size: ["S", "M", "L"],
        color: ["مشکی", "سفید", "بژ"],
        price: 185000,
        wage: 75000,
        discount: 0
      },
      {
        name: "شورت مردانه جیر",
        description: "شورت مردانه از جنس جیر مصنوعی با ظاهر مدرن",
        pictures: ["https://asenasize.ir/wp-content/uploads/2025/05/%D8%B4%D9%88%D8%B1%D8%AA-%D9%85%D8%B1%D8%AF%D8%A7%D9%86%D9%87-%D8%AA%D8%B1%DA%A9-%D8%A8%D8%A7%DA%A9%DB%8C%D9%81%DB%8C%D8%AA-%D9%86%D8%AE%DB%8C-%D8%B6%D8%AF%D8%AD%D8%B3%D8%A7%D8%B3%DB%8C%D8%AA-%D9%88-%D9%86%DB%8C%D9%85-%D9%BE%D8%A7-13.jpg"],
        size: ["S", "M", "L"],
        color: ["مشکی جیر", "قهوه‌ای جیر", "خاکستری جیر"],
        price: 240000,
        wage: 95000,
        discount: 25
      },
      {
        name: "شورت زنانه طرح دار",
        description: "شورت زنانه با طرح‌های فانتزی و جذاب",
        pictures: ["https://asenasize.ir/wp-content/uploads/2025/05/%D8%AC%D9%88%D8%B1%D8%A7-%D9%88-%D8%B4%D9%88%D8%B1%D8%AA-21.jpg"],
        size: ["XS", "S", "M"],
        color: ["مشکی با طرح سفید", "سفید با طرح مشکی", "صورتی با طرح"],
        price: 165000,
        wage: 65000,
        discount: 15
      },
      {
        name: "شورت مردانه ضد حساسیت",
        description: "شورت مردانه برای پوست‌های حساس بدون مواد شیمیایی",
        pictures: ["https://asenasize.ir/wp-content/uploads/2024/09/jpeg-optimizer_IMG_20240917_234606_346.jpeg"],
        size: ["S", "M", "L", "XL"],
        color: ["سفید", "کرم", "آبی روشن"],
        price: 155000,
        wage: 62000,
        discount: 0
      },
      {
        name: "شورت زنانه نخی ساده",
        description: "شورت زنانه نخی ساده و راحت برای استفاده روزانه",
        pictures: ["https://asenasize.ir/wp-content/uploads/2024/10/photo_2025-06-02_23-50-45_6_11zon.jpg"],
        size: ["S", "M", "L", "XL"],
        color: ["سفید", "مشکی", "صورتی", "آبی"],
        price: 90000,
        wage: 38000,
        discount: 5
      },
      {
        name: "شورت مردانه استرچ",
        description: "شورت مردانه با قابلیت کشسانی بالا",
        pictures: ["https://asenasize.ir/wp-content/uploads/2024/09/jpeg-optimizer_IMG_20240917_234718_903.jpeg"],
        size: ["M", "L", "XL", "XXL"],
        color: ["مشکی", "خاکستری تیره", "آبی نفتی"],
        price: 130000,
        wage: 52000,
        discount: 10
      },
      {
        name: "شورت زنانه ران بالا",
        description: "شورت زنانه با مدل ران بالا و طرح زیبا",
        pictures: ["https://asenasize.ir/wp-content/uploads/2024/10/photo_2025-06-02_23-51-06_11_11zon.jpg"],
        size: ["S", "M", "L"],
        color: ["مشکی", "قرمز", "بنفش"],
        price: 145000,
        wage: 58000,
        discount: 20
      },
      {
        name: "شورت مردانه میکروفایبر",
        description: "شورت مردانه از جنس میکروفایبر سبک و نرم",
        pictures: ["https://asenasize.ir/wp-content/uploads/2025/02/IMG_0665-scaled_4_11zon.jpeg"],
        size: ["S", "M", "L", "XL"],
        color: ["مشکی", "خاکستری", "آبی", "سبز"],
        price: 170000,
        wage: 68000,
        discount: 15
      },
      {
        name: "شورت زنانه توله دار",
        description: "شورت زنانه با پد توله نرم برای راحتی بیشتر",
        pictures: ["https://asenasize.ir/wp-content/uploads/2024/10/photo_2025-06-02_23-50-32_4_11zon.jpg"],
        size: ["S", "M", "L"],
        color: ["صورتی", "سفید", "مشکی"],
        price: 160000,
        wage: 64000,
        discount: 0
      },
      {
        name: "شورت مردانه زمستانی",
        description: "شورت مردانه گرم و ضخیم برای فصل زمستان",
        pictures: ["https://asenasize.ir/wp-content/uploads/2025/02/IMG_0637-scaled_1_11zon.jpeg"],
        size: ["M", "L", "XL", "XXL"],
        color: ["مشکی", "خاکستری تیره", "آبی تیره"],
        price: 195000,
        wage: 78000,
        discount: 22
      },
      {
        name: "شورت زنانه پنبه ارگانیک",
        description: "شورت زنانه از پنبه ارگانیک صد درصد طبیعی",
        pictures: ["https://asenasize.ir/wp-content/uploads/2024/10/photo_%DB%B2%DB%B0%DB%B2%DB%B5-%DB%B0%DB%B6-%DB%B0%DB%B1_%DB%B1%DB%B7-%DB%B2%DB%B5-%DB%B3%DB%B4_3.jpg"],
        size: ["XS", "S", "M", "L"],
        color: ["طبیعی", "سفید", "بژ", "صورتی کم رنگ"],
        price: 200000,
        wage: 80000,
        discount: 18
      },
      {
        name: "سوتین پد دار ساده",
        description: "سوتین پددار نخی با پوشش کامل و راحت برای استفاده روزانه",
        pictures: ["https://mega-secret.com/wp-content/uploads/2025/05/InShot_20250506_203444100-scaled.jpg"],
        size: ["70A", "70B", "75A", "75B", "80A", "80B"],
        color: ["سفید", "مشکی", "بژ", "صورتی کم رنگ"],
        price: 185000,
        wage: 75000,
        discount: 10
      },
      {
        name: "سوتین اسپرت بدون سیم",
        description: "سوتین ورزشی بدون سیم با کشش مناسب برای فعالیت‌های ورزشی",
        pictures: ["https://mega-secret.com/wp-content/uploads/2024/08/photo_1_2024-08-12_19-05-32.jpg"],
        size: ["S", "M", "L", "XL"],
        color: ["مشکی", "خاکستری", "صورتی", "آبی"],
        price: 220000,
        wage: 90000,
        discount: 15
      },
      {
        name: "سوتین پوش بالا توری",
        description: "سوتین توری زیبا با طراحی پوش بالا مناسب برای لباس‌های یقه باز",
        pictures: ["https://mega-secret.com/wp-content/uploads/2025/12/5888823075820735658-1.jpg"],
        size: ["70B", "75B", "75C", "80B", "80C"],
        color: ["مشکی توری", "قرمز توری", "بورگوندی"],
        price: 275000,
        wage: 110000,
        discount: 20
      },
      {
        name: "سوتین بالشتک دار پر کننده",
        description: "سوتین با بالشتک پرکننده برای حجم دهی طبیعی",
        pictures: ["https://mega-secret.com/wp-content/uploads/2024/10/5897880251311180269-1.jpg"],
        size: ["70A", "70B", "75A", "75B", "80A"],
        color: ["بژ", "سفید", "مشکی", "صورتی"],
        price: 195000,
        wage: 80000,
        discount: 5
      },
      {
        name: "سوتین شیردوش مخصوص شیردهی",
        description: "سوتین مخصوص دوران شیردهی با طراحی بازشو آسان",
        pictures: ["https://neevstyle.com/wp-content/uploads/2024/06/iso-web.jpg"],
        size: ["75B", "75C", "80B", "80C", "85B"],
        color: ["سفید", "مشکی", "بژ", "آبی کم رنگ"],
        price: 245000,
        wage: 100000,
        discount: 0
      }
    ];

    let models = this.productRepo.create(all)
    await this.productRepo.save(models)
    return 'This action adds a new product';
  }

  async findAll() {
    let all = await this.productRepo.find()
    return   {
      message : 'done',
      statusCode : 200,
      data : all
    }
  }



  async getAllSuggestion() {
    let all = await this.productRepo.find()

    let data : Record<string , {}[]> = {
      "شورت مردانه" : [],
      "سوتین تک و ست زنانه" : [],
      "شورت زنانه" : [],
    }
    for (let i of all){
      if (i.name.includes('مردانه')){
        data['شورت مردانه'].push(i)
      }else if(i.name.includes('سوتین')){
        data['سوتین تک و ست زنانه'].push(i)
      }else if(i.name.includes('زنانه')){
        data['شورت زنانه'].push(i)
      }
    }

    return {
      message : 'done',
      statusCode : 200,
      data : data
    }
  }

  findOne(id: number) {
    return `This action returns a #${id} product`;
  }

  update(id: number, updateProductDto: UpdateProductDto) {
    return `This action updates a #${id} product`;
  }

  remove(id: number) {
    return `This action removes a #${id} product`;
  }
}

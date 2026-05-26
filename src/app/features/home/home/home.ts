import { Component } from '@angular/core';
import { BannerImage } from '../banner-image/banner-image';
import { Categories } from '../categories/categories';
import { FeaturesRow } from '../features-row/features-row';
import { TrendingProducts } from '../trending-products/trending-products';
import { PromoBanners } from '../promo-banners/promo-banners';
import { DealsOfTheDay } from '../deals-of-the-day/deals-of-the-day';
import { ElectronicGadgets } from '../electronic-gadgets/electronic-gadgets';
import { BannerTablet } from '../banner-tablet/banner-tablet';
import { NewArrivals } from '../new-arrivals/new-arrivals';
import { DisplayAllProductsEnding } from '../display-all-products-ending/display-all-products-ending';
import { BlogPosts } from '../blog-posts/blog-posts';
import { NewsLetter } from '../news-letter/news-letter';

@Component({
  selector: 'app-home',
  imports: [
    BannerImage,
    Categories,
    FeaturesRow,
    TrendingProducts,
    PromoBanners,
    DealsOfTheDay,
    ElectronicGadgets,
    BannerTablet,
    NewArrivals,
    DisplayAllProductsEnding,
    BlogPosts,
    NewsLetter
  ],
  templateUrl: './home.html',
})
export class Home {
}

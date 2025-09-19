import {Image} from "react-native";
import {IsIPAD} from "@/themes/app.constant";
import { verticalScale } from "react-native-size-matters"


export const onBoardingSlides: onBoardingSlideTypes[] = [
    {
        color: "#40E0D0",
        title: "Explore",
        image: (
            <Image
                source={One}
                style={{
                    width: IsIPAD ? verticalScale(285) : verticalScale(320),
                    height: IsIPAD ? verticalScale(345) : verticalScale(330)
                }}
            />
        ),
        secondTitle: "Our Community",
        subTitle: "Find the perfect source to enhance your career prospectives"
    }
]